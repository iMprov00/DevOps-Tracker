# Ранее: пользователи и права

Задание №1 «Новенькие в отделе», сдано 16.11.2026.

```bash
sudo useradd -m -s /bin/bash ivan
sudo passwd ivan
sudo usermod -aG buh ivan
id ivan
ls -l файл
chmod 644 файл
```

Без `-a` команда `usermod -G` заменит дополнительные группы.
