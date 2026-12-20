# 4. grep

Лабораторная: `labs/linux-basics/1.live-in-terminal/4.grep`

```bash
grep "слово" файл
grep -i "слово" файл
grep -v "слово" файл
grep -n "слово" файл
grep -c "слово" файл
grep -w "word" файл
grep -E "один|два" файл
grep -C 3 "слово" файл
grep -r "слово" каталог
```

`-c` считает строки, не число вхождений.
Шаблон с `|` держи в кавычках.
