# 11. chmod и chown

Лабораторная: `labs/linux-basics/1.live-in-terminal/11.chmod-and-chown`

```bash
chmod u+x файл.sh
chmod 755 файл.sh
chmod 644 файл.txt
chmod -R u=rwX,go=rX каталог
sudo chown пользователь:группа файл
umask
getfacl файл
sudo setfacl -m u:имя:r файл
```

`4` чтение, `2` запись, `1` выполнение.
Сменить владельца может только root.
SUID `4`, SGID `2`, sticky `1`. На `/tmp` обычно sticky.
Без `x` на каталоге внутрь не войти.
