#!/usr/bin/env python3
"""Gera arquivos.js a partir dos arquivos PDF e Word presentes em materiais/."""
import json
import re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
FORMATOS = {".pdf": "PDF", ".docx": "DOCX", ".doc": "DOC"}


def nome_legivel(path):
    return re.sub(r"\s+", " ", path.stem.replace("_", " ").replace("-", " ")).strip()


def chave_natural(path):
    return [[0, int(part)] if part.isdigit() else [1, part.casefold()]
            for part in re.split(r"(\d+)", path.name)]


def gerar_indice(root=ROOT):
    base = root / "materiais"
    indice = {}
    for arquivo in sorted((p for p in base.rglob("*") if p.is_file() and not p.is_symlink()
                           and p.suffix.lower() in FORMATOS
                           and not p.name.startswith((".", "~$"))),
                          key=lambda p: (chave_natural(p), p.as_posix())):
        partes = arquivo.relative_to(base).parts
        if len(partes) != 5 or partes[3] not in ("conteudo", "planos-de-aula", "exercicios", "testes", "avaliacoes"):
            print(f"AVISO: ignorado, estrutura incorreta: {arquivo.relative_to(root)}")
            continue
        url = "/".join(quote(parte, safe="") for parte in arquivo.relative_to(root).parts)
        chave = "/".join(partes[:-1])
        indice.setdefault(chave, []).append({"titulo": nome_legivel(arquivo), "url": url,
                                               "formato": FORMATOS[arquivo.suffix.lower()]})
    (root / "arquivos.js").write_text(
        "// Gerado automaticamente por scripts/gerar_indice.py. Não edite à mão.\n"
        + "const ARQUIVOS = " + json.dumps(indice, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"{sum(map(len, indice.values()))} arquivo(s) PDF/Word indexado(s).")
    return indice


if __name__ == "__main__":
    gerar_indice()
