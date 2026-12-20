# 6. Переменные

Лабораторная: `labs/linux-basics/1.live-in-terminal/6.echo-and-var`

```bash
имя="значение"
echo "$имя"
сегодня=$(date)
echo $((2 + 3))
export X
unset X
printenv HOME
source ~/.profile
```

Вокруг `=` пробелов нет. `"$имя"` подставляет значение, `'$имя'` нет.
Дочерний процесс видит только `export`.
Login-оболочка читает `~/.profile`, обычная вкладка — `~/.bashrc`.
