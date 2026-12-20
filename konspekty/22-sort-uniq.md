# 22. sort и uniq

Лабораторная: `labs/linux-basics/1.live-in-terminal/22.sort-uniq`

```bash
sort файл
sort -n файл
sort -t: -k3,3n /etc/passwd
sort файл | uniq
sort файл | uniq -c
sort -u файл
```

Без `-n` числа сортируются как текст: `10` раньше `9`.
`uniq` убирает только соседние повторы, поэтому сначала `sort`.
`sort -u` оставляет по одному экземпляру. `uniq -u` оставляет только уникальные строки.
