"""Converte o template do protótipo do Claude Design (Canis.dc.html) em um componente React (TSX).

Uso: python3 tools/dc-to-tsx.py <Canis.dc.html> <saida.tsx> <saida-hover.css>

Mantém a marcação, os estilos e os textos do protótipo. As regras seguem o runtime do
Claude Design (support.js): <sc-if> mostra o conteúdo quando o valor é verdadeiro,
<sc-for> repete o conteúdo para cada item da lista, style aceita texto ou objeto,
style-hover vira uma classe com :hover e !important, e texto interpolado mostra
elementos React como estão e ignora null e booleanos.
"""
import hashlib
import html
import json
import re
import sys

VOID = {"input", "br", "img", "hr", "meta", "link", "source", "area", "col", "embed", "param", "track", "wbr"}
NUMERIC_ATTRS = {"maxLength", "rows", "colSpan", "rowSpan", "tabIndex", "width", "height", "cx", "cy", "r", "strokeWidth", "cols", "size"}
DROP_ATTRS = {"hint-placeholder-count", "hint-placeholder-val"}
IDENT = re.compile(r"^[A-Za-z_$][A-Za-z0-9_$]*$")
BIND_WHOLE = re.compile(r"^\s*\{\{\s*([^}]+?)\s*\}\}\s*$")
BIND_ANY = re.compile(r"\{\{\s*([^}]+?)\s*\}\}")

TOKEN = re.compile(r"<!--.*?-->|</([A-Za-z][\w-]*)\s*>|<([A-Za-z][\w-]*)((?:\s+[^\s=>/]+=\"[^\"]*\")*)\s*(/?)>|([^<]+)", re.S)
ATTR = re.compile(r"([^\s=>/]+)=\"([^\"]*)\"")


def parse(src):
    root = {"tag": "#root", "attrs": [], "kids": []}
    stack = [root]
    for m in TOKEN.finditer(src):
        close, tag, attrs, selfclose, text = m.groups()
        if m.group(0).startswith("<!--"):
            continue
        if close:
            if stack[-1]["tag"] != close:
                raise SystemExit("fechamento inesperado </%s> com <%s> aberto" % (close, stack[-1]["tag"]))
            stack.pop()
        elif tag:
            node = {"tag": tag, "attrs": ATTR.findall(attrs or ""), "kids": []}
            stack[-1]["kids"].append(node)
            if not selfclose and tag.lower() not in VOID:
                stack.append(node)
        elif text is not None:
            stack[-1]["kids"].append({"text": text})
    if len(stack) != 1:
        raise SystemExit("elementos sem fechamento: " + ", ".join(n["tag"] for n in stack[1:]))
    return root


def path_expr(path, scope):
    path = path.strip()
    if path in ("true", "false", "null"):
        return path
    parts = path.split(".")
    for p in parts:
        if not IDENT.match(p) and not p.isdigit():
            raise SystemExit("expressão fora do padrão: " + path)
    head, rest = parts[0], parts[1:]
    base = head if head in scope else "v." + head
    out = base
    for p in rest:
        out += "?.[%s]" % p if p.isdigit() else "?." + p
    return out


def css_to_obj(css):
    out = {}
    for decl in css.split(";"):
        if ":" not in decl:
            continue
        prop, val = decl.split(":", 1)
        prop = prop.strip()
        key = prop if prop.startswith("--") else re.sub(r"-([a-z])", lambda mm: mm.group(1).upper(), prop)
        out[key] = val.strip()
    return out


def js_str(s):
    return json.dumps(s, ensure_ascii=False)


def template_literal(raw, scope):
    pieces = BIND_ANY.split(raw)
    out = "`"
    for i, piece in enumerate(pieces):
        if i % 2:
            out += "${str(%s)}" % path_expr(piece, scope)
        else:
            out += piece.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
    return out + "`"


class Converter:
    def __init__(self):
        self.hover = {}

    def hover_class(self, css):
        css = html.unescape(css)
        cls = "hv-" + hashlib.sha1(css.encode()).hexdigest()[:8]
        decls = [d.strip() for d in css.split(";") if d.strip()]
        rule = ";".join(d if d.endswith("!important") else d + " !important" for d in decls)
        self.hover[cls] = ".%s:hover{%s}" % (cls, rule)
        return cls

    def attrs(self, tag, attrs, scope):
        props, classes = [], []
        for name, raw in attrs:
            raw_u = html.unescape(raw)
            if name in DROP_ATTRS:
                continue
            if name == "style-hover":
                classes.append(self.hover_class(raw))
                continue
            if name.startswith("style-"):
                raise SystemExit("pseudo-classe não tratada: " + name)
            if name == "class":
                name = "className"
            if name == "for":
                name = "htmlFor"
            whole = BIND_WHOLE.match(raw_u)
            if name == "style":
                if whole:
                    props.append("style={sx(%s)}" % path_expr(whole.group(1), scope))
                elif "{{" in raw_u:
                    props.append("style={sx(%s)}" % template_literal(raw_u, scope))
                else:
                    props.append("style={%s}" % json.dumps(css_to_obj(raw_u), ensure_ascii=False))
                continue
            if whole:
                expr = path_expr(whole.group(1), scope)
                if name == "value" and tag in ("input", "select", "textarea", "option"):
                    expr = "%s ?? \"\"" % expr
                elif name == "checked":
                    expr = "%s ?? false" % expr
                props.append("%s={%s}" % (name, expr))
            elif "{{" in raw_u:
                props.append("%s={%s}" % (name, template_literal(raw_u, scope)))
            elif name in NUMERIC_ATTRS and re.match(r"^-?\d+(\.\d+)?$", raw_u):
                props.append("%s={%s}" % (name, raw_u))
            else:
                props.append("%s=%s" % (name, js_str(raw_u)) if '"' not in raw_u and "\\" not in raw_u else "%s={%s}" % (name, js_str(raw_u)))
        if classes:
            props.append("className=%s" % js_str(" ".join(classes)))
        return props

    def text(self, raw, scope):
        if "{{" not in raw:
            if not raw.strip():
                return ['{" "}'] if " " in raw else []
            return ["{%s}" % js_str(html.unescape(re.sub(r"\s*\n\s*", " ", raw)))]
        out = []
        for i, piece in enumerate(BIND_ANY.split(raw)):
            if i % 2:
                out.append("{txt(%s)}" % path_expr(piece, scope))
            elif piece:
                if not piece.strip():
                    if " " in piece:
                        out.append('{" "}')
                    continue
                out.append("{%s}" % js_str(html.unescape(re.sub(r"\s*\n\s*", " ", piece))))
        return out

    def node(self, n, scope, ind):
        pad = "  " * ind
        if "text" in n:
            return [pad + t for t in self.text(n["text"], scope)]
        tag, attrs, kids = n["tag"], n["attrs"], n["kids"]
        if tag == "sc-if":
            val = dict(attrs).get("value", "")
            m = BIND_WHOLE.match(val)
            if not m:
                raise SystemExit("sc-if sem valor ligado: " + val)
            lines = [pad + "{%s ? (" % path_expr(m.group(1), scope), pad + "  <>"]
            for k in kids:
                lines += self.node(k, scope, ind + 2)
            return lines + [pad + "  </>", pad + ") : null}"]
        if tag == "sc-for":
            a = dict(attrs)
            m = BIND_WHOLE.match(a.get("list", ""))
            var = a.get("as", "item")
            if not m or not IDENT.match(var):
                raise SystemExit("sc-for inválido")
            lines = [pad + "{arr(%s).map((%s, $index: number) => (" % (path_expr(m.group(1), scope), var), pad + "  <Fragment key={$index}>"]
            for k in kids:
                lines += self.node(k, scope | {var, "$index"}, ind + 2)
            return lines + [pad + "  </Fragment>", pad + "))}"]
        props = self.attrs(tag, attrs, scope)
        open_tag = "<" + tag + ("" if not props else " " + " ".join(props))
        if tag.lower() in VOID or not kids:
            return [pad + open_tag + " />"]
        lines = [pad + open_tag + ">"]
        for k in kids:
            lines += self.node(k, scope, ind + 1)
        return lines + [pad + "</%s>" % tag]


HEADER = '''/*
 * Tela do Canis, convertida do protótipo do Claude Design (design/.../Canis.dc.html)
 * por tools/dc-to-tsx.py. Não edite à mão: rode o conversor de novo.
 *
 * A marcação, os estilos e os textos são os do protótipo. Os valores vêm do
 * modelo de tela (vm) que src/prototype/canis-app.js monta a cada renderização.
 */
/* eslint-disable @typescript-eslint/no-explicit-any -- o modelo de tela vem dos módulos do protótipo, ainda sem tipos */
import { Fragment } from "react";
import { arr, str, sx, txt } from "./dc";
import "./canis-hover.css";

export function CanisView({ v }: { v: any }) {
  return (
'''


def main():
    src_path, out_tsx, out_css = sys.argv[1:4]
    src = open(src_path, encoding="utf-8").read()
    start = src.index("</helmet>") + len("</helmet>")
    end = src.index("</x-dc>")
    tree = parse(src[start:end])
    elements = [k for k in tree["kids"] if "tag" in k]
    if len(elements) != 1:
        raise SystemExit("o template deveria ter um único elemento raiz")
    conv = Converter()
    body = conv.node(elements[0], frozenset(), 2)
    open(out_tsx, "w", encoding="utf-8").write(HEADER + "\n".join(body) + "\n  );\n}\n")
    open(out_css, "w", encoding="utf-8").write(
        "/* Estados de passagem do mouse do protótipo (style-hover), gerados por tools/dc-to-tsx.py. */\n"
        + "\n".join(conv.hover[k] for k in sorted(conv.hover)) + "\n")
    print("ok: %d linhas, %d classes de hover" % (len(body), len(conv.hover)))


if __name__ == "__main__":
    main()
