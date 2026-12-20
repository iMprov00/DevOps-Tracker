# 19. cut и paste

Лабораторная: `labs/linux-basics/1.live-in-terminal/19.cut-and-paste`

```bash
cut -d: -f1,7 /etc/passwd
cut -c1-5 файл
paste файл1 файл2
paste -d ',' файл1 файл2
paste -s файл
```

У `cut` разделитель `-d` — один символ. Несколько пробелов дают пустые поля.
Для рваных колонок надёжнее `awk`.
