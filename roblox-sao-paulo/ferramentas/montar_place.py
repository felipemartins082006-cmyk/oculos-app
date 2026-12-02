"""
Monta SaoPaulo.rbxlx (arquivo de place do Roblox) a partir da pasta src/,
sem precisar instalar o Rojo. Abra o arquivo gerado no Roblox Studio.

Uso: python ferramentas/montar_place.py
"""
import os
from xml.sax.saxutils import escape

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(RAIZ, "src")
ref = 0


def novo_ref():
    global ref
    ref += 1
    return f"RBX{ref}"


def item(classe, nome, filhos="", props=""):
    return (f'<Item class="{classe}" referent="{novo_ref()}"><Properties>'
            f'<string name="Name">{escape(nome)}</string>{props}</Properties>{filhos}</Item>\n')


def script(caminho):
    arquivo = os.path.basename(caminho)
    if arquivo.endswith(".server.lua"):
        classe, nome = "Script", arquivo[:-11]
    elif arquivo.endswith(".client.lua"):
        classe, nome = "LocalScript", arquivo[:-11]
    else:
        classe, nome = "ModuleScript", arquivo[:-4]
    fonte = open(caminho, encoding="utf-8").read().replace("]]>", "]]]]><![CDATA[>")
    return item(classe, nome, props=f'<ProtectedString name="Source"><![CDATA[{fonte}]]></ProtectedString>')


def pasta(caminho):
    out = ""
    for nome in sorted(os.listdir(caminho)):
        p = os.path.join(caminho, nome)
        if os.path.isdir(p):
            out += item("Folder", nome, pasta(p))
        elif nome.endswith(".lua"):
            out += script(p)
    return out


xml = ('<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" version="4">\n'
       + item("Workspace", "Workspace", item("Terrain", "Terrain"),
              '<bool name="StreamingEnabled">true</bool>')
       + item("ReplicatedStorage", "ReplicatedStorage", item("Folder", "SaoPaulo", pasta(os.path.join(SRC, "shared"))))
       + item("ServerScriptService", "ServerScriptService", pasta(os.path.join(SRC, "server")))
       + item("StarterPlayer", "StarterPlayer", item("StarterPlayerScripts", "StarterPlayerScripts", pasta(os.path.join(SRC, "client"))))
       + "</roblox>\n")
saida = os.path.join(RAIZ, "SaoPaulo.rbxlx")
open(saida, "w", encoding="utf-8").write(xml)
print("ok:", saida, len(xml) // 1024, "KB")
