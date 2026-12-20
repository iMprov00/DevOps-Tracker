# 14. Создать пользователя и группу

Лабораторная: `labs/linux-basics/1.live-in-terminal/14.useradd-and-groupadd`

Краткое повторение: объяснение, синтаксис, примеры, базовые флаги. Это не ответы на упражнения.

`useradd`, `groupadd`, `usermod` и правка sudoers — от root (`sudo`). Ошибки в sudoers опасны: правь только на учебной ВМ и только через `visudo`.

```
sudo useradd -m -s /bin/bash имя
sudo passwd имя
sudo groupadd группа
sudo usermod -aG группа имя
id имя
sudo userdel -r имя
sudo команда
sudo -l
sudo -i
sudo -iu имя
su - имя
sudo usermod -aG sudo имя
```

**sudoers:**
```
sudo visudo
sudo visudo -f /etc/sudoers.d/имя
sudo visudo -c
sudo visudo -cf файл
```
Команды в правиле — с полным путём. `%` — группа. `NOPASSWD:` — без пароля (двоеточие обязательно).

> ***На что обратить внимание***
>
> `usermod -aG` — сначала группа, потом пользователь; без `-a` список доп. групп **перезапишется**. sudoers править только через `visudo` и только на учебной ВМ. `su -` спрашивает пароль **того**, кем становишься; `sudo` — твой.
> **Путь в правиле:** лишний слэш в конце пути к команде — уже другая команда. **Права 0440** на файлы в `/etc/sudoers.d` (после `visudo -f` часто бывает `0640` — поправь). **Проверка всех файлов:** `sudo visudo -c` без `-f`; `visudo -cf` смотрит только один файл.
