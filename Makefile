export SOURCE_DATE_EPOCH = 1767225600
export FORCE_SOURCE_DATE = 1

.PHONY: all pdf verify clean

all: pdf verify

pdf: main.pdf

main.pdf: main.tex disclosure.tex
	pdflatex -interaction=nonstopmode -halt-on-error main.tex
	pdflatex -interaction=nonstopmode -halt-on-error main.tex

verify:
	python3 verification/verify_collisions.py

clean:
	rm -f main.aux main.log main.out main.toc main.fls main.fdb_latexmk
