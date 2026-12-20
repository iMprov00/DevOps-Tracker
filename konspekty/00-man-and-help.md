# 0. man, --help, help

Лабораторная: `labs/linux-basics/1.live-in-terminal/0.man-and-help`

Флаг ищут на самой машине.

```bash
ls --help
man ls
help cd
type cd
whatis crontab
man 5 crontab
man -k "space usage"
apropos password
```

В man: `/слово` поиск, `n` дальше, `q` выход.
Разделы: 1 команды, 5 форматы файлов, 8 команды администратора.
Если `man -k` ничего не находит: `sudo mandb`.
