# 26. tar и ln

Лабораторная: `labs/linux-basics/1.live-in-terminal/26.tar-and-ln`

```bash
tar -cvf archive.tar каталог
tar -czvf archive.tar.gz каталог
tar -xvf archive.tar
tar -tf archive.tar
ln файл ещё-имя
ln -s /путь/к/файлу ссылка
ls -li файл ещё-имя
```

У `tar` флаг `f` ставь последним среди слитных флагов.
Жёсткая ссылка — ещё одно имя того же inode. Символическая указывает на путь и ломается, если цель удалили.
Относительный путь в симлинке считается от каталога самой ссылки.
