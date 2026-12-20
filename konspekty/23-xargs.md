# 23. xargs

Лабораторная: `labs/linux-basics/1.live-in-terminal/23.xargs`

```bash
cat список.txt | xargs команда
cat список.txt | xargs -n 2 команда
cat список.txt | xargs -I {} mv {} backup/
find . -name '*.log' -print0 | xargs -0 rm
printf "" | xargs -r ls
```

`xargs` подставляет аргументы, а не отдаёт поток на stdin.
Имена с пробелами надёжнее через `-print0` и `-0`.
Без `-r` GNU xargs при пустом вводе всё равно один раз запустит команду.
