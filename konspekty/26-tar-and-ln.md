# 26. Упаковать архив и создать ссылку

Лабораторная: `labs/linux-basics/1.live-in-terminal/26.tar-and-ln`

Краткое повторение: объяснение, синтаксис, примеры, базовые флаги. Это не ответы на упражнения.

**tar** — собрать/распаковать архив. В слитных флагах `-f` ставь последней перед именем архива.

```
tar -cvf archive.tar dir/
tar -czvf archive.tar.gz dir/
tar -xvf archive.tar
tar -xzf archive.tar.gz -C /path/to/extract
tar -tvf archive.tar
tar -czf proj.tgz --exclude='*.log' proj
gzip -k file
gunzip file.gz
```
`-c` создать, `-x` извлечь, `-t` список, `-z` gzip, `-j` bzip2, `-J` xz, `-v` подробно, `-C` каталог (создай заранее).

**ln:**
```
ln original.txt hardlink.txt
ln -s original.txt symlink.txt
ln -sf цель ссылка
ln -sfn new_dir dir_link
find . -xtype l
```

> ***На что обратить внимание***
>
> Расширение архива сжатие не включает — нужен флаг (`z`, `j`, `J`). `tar` часто срезает ведущий `/` у абсолютных путей («Removing leading `/`…»). Жёсткая ссылка — ещё одно имя того же inode; на каталог и на другую ФС её не сделать. Относительный путь в символической ссылке считается от каталога **самой ссылки**, не от текущего. У `tar` не путай порядок: `tar -cvfz a.tar.gz dir` создаст архив с именем `z`.
