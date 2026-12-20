# 24. tr и tee

Лабораторная: `labs/linux-basics/1.live-in-terminal/24.tr-and-tee`

```bash
echo "hello world" | tr ' ' '_'
echo "a  b" | tr -s ' '
echo "abc" | tr -d 'b'
echo "abc" | tr '[:lower:]' '[:upper:]'
ls | tee output.txt
ls | tee -a output.txt
```

`tr` читает stdin, файлы сам не открывает.
GNU `tr` работает с байтами: регистр русских букв он обычно не меняет.
`tee` пишет и на экран, и в файл. `-a` дописывает.
