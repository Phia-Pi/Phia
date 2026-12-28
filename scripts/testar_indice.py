"""Testes independentes do índice de materiais, sem modificar arquivos do portal."""
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import unquote
import json

from gerar_indice import gerar_indice

def main():
    with TemporaryDirectory() as directory:
        root = Path(directory)
        prefix = root / "materiais" / "6-ano" / "numeros" / "fracoes"
        categories = ("conteudo", "planos-de-aula", "exercicios", "testes", "avaliacoes")

        def add(path):
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text("Teste temporário — não publicar.", encoding="utf-8")

        for category in categories:
            for name in ("Aula 2 - Frações.PDF", "Aula 10 - Frações.pdf", "Aula 2 — revisão.DOCX", "Aula antiga.doc"):
                add(prefix / category / name)
            for name in ("~$Aula.docx", ".oculto.pdf", "README.txt", "imagem.png"):
                add(prefix / category / name)
        add(prefix / "pasta-incorreta" / "Não indexar.pdf")
        add(prefix / "conteudo" / "pasta-extra" / "Não indexar.pdf")

        index = gerar_indice(root)
        assert len(index) == 5
        for category in categories:
            key = f"6-ano/numeros/fracoes/{category}"
            files = index[key]
            assert len(files) == 4
            assert [f["formato"] for f in files].count("PDF") == 2
            assert {f["formato"] for f in files} == {"PDF", "DOCX", "DOC"}
            pdfs = [f for f in files if f["formato"] == "PDF"]
            assert pdfs[0]["titulo"] == "Aula 2 Frações"
            assert pdfs[1]["titulo"] == "Aula 10 Frações"
            for file in files:
                assert (root / unquote(file["url"])).is_file()
                assert " " not in file["url"]
                assert "ç" not in file["url"]
        generated = (root / "arquivos.js").read_text(encoding="utf-8")
        assert json.loads(generated.split("const ARQUIVOS = ", 1)[1].removesuffix(";\n")) == index
        print("OK: cinco categorias, PDF/DOCX/DOC, ordenação, caracteres especiais e arquivos ignorados.")

if __name__ == "__main__":
    main()
