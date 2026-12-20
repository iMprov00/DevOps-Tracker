# 14. Пользователи, группы и sudo

Лабораторная: `labs/linux-basics/1.live-in-terminal/14.useradd-and-groupadd`

```bash
sudo useradd -m -s /bin/bash имя
sudo passwd имя
sudo groupadd группа
sudo usermod -aG группа имя
id имя
sudo visudo -f /etc/sudoers.d/имя
sudo visudo -c
sudo -l
```

Без `-a` команда `usermod -G` заменит список групп.
sudoers правь только через `visudo`. Права файла обычно `0440`.
`su -` спрашивает пароль того, кем становишься. `sudo` спрашивает твой.
