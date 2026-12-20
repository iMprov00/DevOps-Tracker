# 21. less, tail и head

Лабораторная: `labs/linux-basics/1.live-in-terminal/21.less-tail-head`

```bash
head -n 5 файл
tail -n 3 файл
tail -f /var/log/syslog
less файл
less -N файл
journalctl -n 5
```

В `less`: пробел дальше, `b` назад, `/текст` поиск, `q` выход.
Если нет `/var/log/syslog`, смотри `journalctl`.
После ротации лога надёжнее `tail -F`.
