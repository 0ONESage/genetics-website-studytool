import fitz
import sys

def extract_text(pdf_path, txt_path):
    print(f"Extracting {pdf_path} to {txt_path}...", flush=True)
    try:
        doc = fitz.open(pdf_path)
        text = ""
        for i, page in enumerate(doc):
            text += f"\n--- Page {i+1} ---\n"
            text += page.get_text()
        with open(txt_path, "w", encoding="utf-8") as f:
            f.write(text)
        print(f"Success! Lines: {len(text.splitlines())}", flush=True)
    except Exception as e:
        print(f"Error: {e}", flush=True)

extract_text("GN Answer Genetics Key Part 1.pdf", "pdf_part1.txt")
extract_text("GN Answer Genetics Key Part 2.pdf", "pdf_part2.txt")
