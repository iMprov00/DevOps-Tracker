# 1. ls, шаблоны и история

Лабораторная: `labs/linux-basics/1.live-in-terminal/1.ls-and-history(wadd)`

В каталог со скобками заходи так: `cd '1.ls-and-history(wadd)'`.

```bash
ls -l
ls -a
ls -A
ls -ld /etc
ls -lah
history
history 5
```

Первый символ `ls -l`: `-` файл, `d` каталог, `l` ссылка.
Шаблоны раскрывает оболочка: `*`, `?`, `[ab]`.
`history -c` чистит только память сессии.
Сертификация: 26 команд `ls`, проверка `./check.sh`.
