# 0. Найти справку без интернета

Лабораторная: `labs/linux-basics/1.live-in-terminal/0.man-and-help`

Краткое повторение: объяснение, синтаксис, примеры, базовые флаги. Это не ответы на упражнения.

`man`, `--help`, `help` и `apropos` — справка на самой машине, без интернета.

***Краткая справка (GNU):**
```
ls --help
tar --help | head
grep --help | less
```

***Встроенные команды bash** (`cd`, `echo`, `export`, `history`, `type`) — через `help`, не через `man`:
```
type cd
help cd
help          # список builtin
```

**Полная страница:** `man ls`. Внутри как в `less`: `/слово`, `n`/`N`, `g`/`G`, `q`. Разделы: NAME, SYNOPSIS (`[...]` — необязательное), OPTIONS, EXAMPLES, SEE ALSO.

**Разделы man:** 1 — команды пользователя, 5 — форматы файлов, 7 — обзоры, 8 — админ. `crontab(5)` = `man 5 crontab`. Без номера `man` берёт первый найденный раздел.

**Когда не знаешь имя:**
```
man -k "space usage"     # то же, что apropos
apropos -s 8 user
```
Если `nothing appropriate` — индекс не построен: `sudo mandb`. Примеры конфигов: `/usr/share/doc/<пакет>/` (`zless`, `zcat`).

> ***На что обратить внимание***
>
> У встроенных команд bash (`cd`, `echo` и др.) часто нет своей man-страницы — смотри `help`. `man crontab` — это раздел 1 (команда); формат файла — `man 5 crontab`. Если `man -k` молчит, нужен `sudo mandb`. Расширение `.tar.gz` само по себе сжатие не включает — для gzip у `tar` нужен отдельный флаг (смотри в `tar --help`).
