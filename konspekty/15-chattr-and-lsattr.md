# 15. chattr и lsattr

Лабораторная: `labs/linux-basics/1.live-in-terminal/15.chattr-and-lsattr`

```bash
sudo chattr +i файл
sudo chattr -i файл
sudo chattr +a файл
lsattr файл
lsattr -d каталог
```

`i` — файл нельзя менять и удалять. `a` — можно только дописывать.
Ставить атрибуты может root. В обычном контейнере `+i` часто не работает.
Атрибуты самого каталога смотри через `lsattr -d`.
