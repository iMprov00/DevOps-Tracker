# 24. Заменить символы и раздвоить вывод

Лабораторная: `labs/linux-basics/1.live-in-terminal/24.tr-and-tee`

Краткое повторение: объяснение, синтаксис, примеры, базовые флаги. Это не ответы на упражнения.

`tr` заменяет/удаляет символы в **потоке** (только stdin, не имена файлов аргументами). `tee` пишет сразу в файл и на stdout.

```
echo "hello world" | tr ' ' '_'
echo "Hello!" | tr -s ' ' '\n' | tr -d '.,:;!' | tr '[:lower:]' '[:upper:]'
tr -d '\r' < dos.txt > unix.txt
ls | tee output.txt
echo "text" | sudo tee /etc/myconfig.conf
echo "text" | sudo tee -a /etc/myconfig.conf > /dev/null
sed 's/.*/\U&/' text.txt
sed 's/.*/\L&/' text.txt
```

Флаги `tr`: `-d` удалить, `-s` сжать повторы. Классы: `[:lower:]`, `[:upper:]`, `[:digit:]`.

> ***На что обратить внимание***
>
> `tr` работает с потоком символов, не с именами файлов как с обычными аргументами. Смена регистра через `[:lower:]` и `[:upper:]` может не затронуть кириллицу (GNU `tr` — побайтно; для русского — GNU sed `\U`/`\L`). `tee` пишет и в файл, и на экран; дописать — `tee -a`. Запись в защищённый файл: `echo … | sudo tee файл`, а не `sudo echo … > файл`.
