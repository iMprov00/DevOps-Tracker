# 10. head и tail

Лабораторная: `labs/linux-basics/1.live-in-terminal/10.head-and-tail`

```bash
head файл
head -n 20 файл
head -c 50 файл
tail -n 30 файл
tail -n +5 файл
tail -f файл
```

По умолчанию показывают 10 строк. `tail -f` останавливают Ctrl+C.
`tail -n +5` печатает с 5-й строки до конца.
