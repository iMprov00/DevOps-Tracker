# 3. Конвейер

Лабораторная: `labs/linux-basics/1.live-in-terminal/3.pipe`

`|` передаёт stdout дальше. stderr в пайп не идёт.

```bash
ls | wc -l
ls -A | wc -l
ls /etc /нет | wc -l
cat файл1 файл2 | wc -w
```

В пайпе `ls` печатает по одному имени в строке.
У `ls -l` первая строка `total` — не файл.
