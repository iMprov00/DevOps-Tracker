# 25. diff и md5sum

Лабораторная: `labs/linux-basics/1.live-in-terminal/25.diff-and-md5sum`

```bash
diff text1.txt text2.txt
diff -u text1.txt text3.txt
diff -q text1.txt text2.txt
md5sum text1.txt
md5sum text1.txt > checksum.md5
md5sum -c checksum.md5
sha256sum text1.txt
```

Код `diff`: 0 файлы одинаковые, 1 есть различия, 2 ошибка.
MD5 годится для случайных повреждений, не для защиты от подделки.
