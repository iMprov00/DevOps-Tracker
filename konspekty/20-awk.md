# 20. awk

Лабораторная: `labs/linux-basics/1.live-in-terminal/20.awk`

```bash
awk '{print $1}' файл
awk -F: '{print $1, $7}' /etc/passwd
awk -F, '$3 > 10 {print $1}' файл
awk 'END {print NR}' файл
```

Программу пиши в одинарных кавычках, иначе оболочка съест `$1`.
`$0` вся строка, `NF` число полей, `NR` номер строки.
