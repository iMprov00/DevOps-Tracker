# 12. find и locate

Лабораторная: `labs/linux-basics/1.live-in-terminal/12.find-and-locate`

```bash
find каталог -name "*.txt"
find каталог -type f -mtime -3
find каталог -size +100M
find каталог -type f -name "*.tmp"
find каталог -type f \( -name "*.txt" -or -name "*.log" \)
sudo updatedb
locate слово
```

Шаблон бери в кавычки. `-delete` ставь в конец и сначала смотри список без него.
`locate` смотрит в базу, не на диск прямо сейчас.
