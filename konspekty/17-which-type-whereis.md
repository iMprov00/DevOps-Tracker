# 17. which, type, whereis

Лабораторная: `labs/linux-basics/1.live-in-terminal/17.which-type-whereis`

```bash
which программа
which -a программа
type команда
type -a команда
whereis программа
hash -r
```

`which` ищет только файлы в `$PATH`. Builtin и алиас он не видит.
Для вопроса «что сейчас запустится» надёжнее `type`.
`whereis` ищет ещё man и исходники.
