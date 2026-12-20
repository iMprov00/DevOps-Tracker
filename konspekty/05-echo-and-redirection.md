# 5. echo и перенаправление

Лабораторная: `labs/linux-basics/1.live-in-terminal/5.echo-and-redirection`

```bash
echo "текст" > файл
echo "ещё" >> файл
команда > ok.txt 2> err.txt
команда > all.txt 2>&1
команда 2> /dev/null
tr a-z A-Z < файл
```

Потоки: 0 stdin, 1 stdout, 2 stderr.
`2>&1` значит: stderr туда, куда сейчас смотрит stdout. Порядок важен.
`sudo echo "текст" > /защищённый` не сработает: файл открывает твоя оболочка.
