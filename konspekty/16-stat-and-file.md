# 16. stat и file

Лабораторная: `labs/linux-basics/1.live-in-terminal/16.stat-and-file`

```bash
stat файл
stat -c "%n %s %a" файл
stat -L ссылка
file файл
file -i файл
```

`stat` — метаданные. `file` — тип по содержимому, не по расширению.
`mtime` — данные, `ctime` — метаданные. `touch` не меняет `ctime`.
