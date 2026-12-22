# Роадмап обучения DevOps

Цель: уверенный Junior DevOps.

Основа — репозиторий ментора [dedanimalfarm/lern](https://github.com/dedanimalfarm/lern), ветка `main`, папка `labs/`. Порядок взят из `labs/LABS-ROADMAP.md`, раздел «Уровень монорепо», с уточнениями из задания: после `linux-basics` идут память, cgroups и процессы, затем troubleshooting; `storage` стоит рядом с дисками; `helm` идёт вместе с оркестрацией.

## Общий прогресс

- Пройдено полностью: **13**
- Всего тем основной шкалы: **231**
- Процент: **5.6%**
- Пройдено с пробелами: **16** (в процент не входят)
- Повторение: **0** (в процент не входят)

В процент входят только темы со статусом «Пройдено».

## Где Максим сейчас

20 декабря 2026 Максим сказал, что раздел `labs/linux-basics/1.live-in-terminal` он прошёл, и начал повторять процессы Linux: `labs/linux-processes/00-basics` и `labs/linux-processes/01-lab`.

21 декабря 2026 устное повторение лабы `labs/linux-processes/00-basics` завершено: все задания 1–9 разобраны, задание 9 засчитано 7 из 7.

22 декабря 2026 устное повторение лабы `labs/linux-processes/01-lab` завершено: все задания 1–15 из 15 пройдены, задание 15 «Межпроцессное взаимодействие (IPC)» засчитано 4 из 4. Лаба `01-lab` полностью пройдена (15 из 15). Весь раздел `labs/linux-processes` (`00-basics` + `01-lab`) полностью пройден (устное повторение).

22 декабря 2026 сдан итоговый блиц-экзамен по разделу `labs/linux-processes` (`00-basics` + `01-lab`): 8.5/10, засчитано. Формат — техническое собеседование Junior/Middle DevOps, 10 вопросов. Готов к вопросам по процессам Linux на реальном собеседовании Junior DevOps; перед собеседованием освежить 2–3 практические детали. Запись: `progress/2026-12-22-linux-processes-blitz-exam.md`.

Сам раздел терминала по записям проверок закрыт не целиком: часть тем сдана, часть закрыта с пробелами. Поэтому внутренние темы не отмечены все как «Пройдено».

Следующий шаг по текущей работе: `labs/linux-troubleshooting/01-system-cpu-ram`.

## 1. Linux

Тем в разделе: 76.

### labs/linux-basics / 1.live-in-terminal

- **Справка: man, --help, help** — `labs/linux-basics/1.live-in-terminal/0.man-and-help`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/0.man-and-help
  - Кратко: Как искать флаги и синтаксис на самой машине.
  - Статус: Пройдено с пробелами
  - Заметка: Конспект есть. Отдельной записи о полной сдаче упражнений нет. 20.12.2026 Максим сказал, что раздел 1.live-in-terminal пройден.

- **ls, виды файлов, шаблоны и история** — `labs/linux-basics/1.live-in-terminal/1.ls-and-history(wadd)`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/1.ls-and-history(wadd)
  - Кратко: Список файлов, glob и история команд. Сертификация The Lord of the LiSt.
  - Статус: Пройдено
  - Заметка: 01.12.2026 сертификация ls 26 из 26 и тема сдана. 07.12.2026 повторная проверка засчитала тему.

- **Команда wc** — `labs/linux-basics/1.live-in-terminal/2.wc`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/2.wc
  - Кратко: Подсчёт строк, слов, символов и байт.
  - Статус: Пройдено
  - Заметка: 02.12.2026 упражнения 1–5 и домашка 1–4 приняты. 07.12.2026 тема снова засчитана.

- **Конвейер pipe** — `labs/linux-basics/1.live-in-terminal/3.pipe`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/3.pipe
  - Кратко: Передача stdout одной команды на stdin следующей.
  - Статус: Пройдено
  - Заметка: 02.12.2026 упражнения 1–3 и домашка 1–3 приняты. 07.12.2026 тема засчитана после переделки пункта 2.

- **Команда grep** — `labs/linux-basics/1.live-in-terminal/4.grep`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/4.grep
  - Кратко: Поиск строк по шаблону.
  - Статус: Пройдено
  - Заметка: 02.12.2026 упражнения 1–9 и домашка 1–4 приняты. 07.12.2026 тема снова засчитана.

- **echo и перенаправление** — `labs/linux-basics/1.live-in-terminal/5.echo-and-redirection`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/5.echo-and-redirection
  - Кратко: stdout, stderr, >, >>, 2>&1.
  - Статус: Пройдено с пробелами
  - Заметка: 02.12.2026 тема закрыта не целиком: упражнение 8 и пункты 8–9 домашки не засчитаны.

- **echo и переменные** — `labs/linux-basics/1.live-in-terminal/6.echo-and-var`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/6.echo-and-var
  - Кратко: Переменные оболочки, export, профили.
  - Статус: Пройдено с пробелами
  - Заметка: 03.12.2026 пункты 5 и 6 домашки не засчитаны.

- **mkdir и rmdir** — `labs/linux-basics/1.live-in-terminal/7.mkdir-and-rmdir`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/7.mkdir-and-rmdir
  - Кратко: Создание и удаление пустых каталогов.
  - Статус: Пройдено
  - Заметка: 03.12.2026 все пункты засчитаны. 07.12.2026 тема снова засчитана.

- **cp и mv** — `labs/linux-basics/1.live-in-terminal/8.cp-and-mv`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/8.cp-and-mv
  - Кратко: Копирование, перемещение и переименование.
  - Статус: Пройдено
  - Заметка: 04.12.2026 упражнения 1–4 и домашка 1–3 засчитаны.

- **cat и more** — `labs/linux-basics/1.live-in-terminal/9.cat-and-more`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/9.cat-and-more
  - Кратко: Просмотр, создание и склейка файлов.
  - Статус: Пройдено
  - Заметка: 04.12.2026 домашка не сдавалась. 07.12.2026 повторная проверка засчитала тему.

- **head и tail** — `labs/linux-basics/1.live-in-terminal/10.head-and-tail`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/10.head-and-tail
  - Кратко: Начало и конец файла.
  - Статус: Пройдено
  - Заметка: 07.12.2026 тема засчитана короткой проверкой.

- **chmod и chown** — `labs/linux-basics/1.live-in-terminal/11.chmod-and-chown`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/11.chmod-and-chown
  - Кратко: Права, владелец, umask, SUID/SGID/sticky, ACL.
  - Статус: Пройдено с пробелами
  - Заметка: 04.12.2026 домашка chmod 1–3 принята; упражнения chmod 1–3 не засчитаны; блоки chown и special-acl не сдавались.

- **find и locate** — `labs/linux-basics/1.live-in-terminal/12.find-and-locate`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/12.find-and-locate
  - Кратко: Поиск по дереву и по базе locate.
  - Статус: Пройдено
  - Заметка: 05.12.2026 сдача была неполной. 07.12.2026 тема засчитана после переделки.

- **vi и vim** — `labs/linux-basics/1.live-in-terminal/13.vi-and-vim`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/13.vi-and-vim
  - Кратко: Базовое редактирование в терминале.
  - Статус: Пройдено с пробелами
  - Заметка: Отдельной записи о сдаче нет. После темы 23 Максим сказал, что остальное прошёл отдельно. 20.12.2026 сказал, что раздел пройден.

- **useradd, groupadd и sudo** — `labs/linux-basics/1.live-in-terminal/14.useradd-and-groupadd`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/14.useradd-and-groupadd
  - Кратко: Пользователи, группы и правила sudoers.
  - Статус: Пройдено
  - Заметка: 06.12.2026 сдача была неполной. 07.12.2026 тема засчитана, включая sudoers.

- **chattr и lsattr** — `labs/linux-basics/1.live-in-terminal/15.chattr-and-lsattr`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/15.chattr-and-lsattr
  - Кратко: Атрибуты immutable и append-only.
  - Статус: Пройдено с пробелами
  - Заметка: 06.12.2026 закрыта без сдачи.

- **stat и file** — `labs/linux-basics/1.live-in-terminal/16.stat-and-file`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/16.stat-and-file
  - Кратко: Метаданные файла и тип по содержимому.
  - Статус: Пройдено с пробелами
  - Заметка: 06.12.2026 закрыта без практики.

- **which, type и whereis** — `labs/linux-basics/1.live-in-terminal/17.which-type-whereis`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/17.which-type-whereis
  - Кратко: Где лежит команда и чем она является для оболочки.
  - Статус: Пройдено
  - Заметка: 06.12.2026 закрыта без заданий. 07.12.2026 тема засчитана.

- **Команда sed** — `labs/linux-basics/1.live-in-terminal/18.sed`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/18.sed
  - Кратко: Потоковый редактор: замена, печать, удаление строк.
  - Статус: Пройдено с пробелами
  - Заметка: 06.12.2026 частичная сдача: упражнения 2–5 засчитаны, упражнение 1 не засчитано, упражнения 6–7 и домашка 1–6 не сдавались.

- **cut и paste** — `labs/linux-basics/1.live-in-terminal/19.cut-and-paste`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/19.cut-and-paste
  - Кратко: Вырезание полей и склейка строк.
  - Статус: Пройдено с пробелами
  - Заметка: 06.12.2026 закрыта по просьбе без выполнения заданий.

- **Команда awk** — `labs/linux-basics/1.live-in-terminal/20.awk`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/20.awk
  - Кратко: Поля, фильтры и простые подсчёты.
  - Статус: Пройдено с пробелами
  - Заметка: 06.12.2026 закрыта по просьбе без выполнения заданий.

- **less, tail и head** — `labs/linux-basics/1.live-in-terminal/21.less-tail-head`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/21.less-tail-head
  - Кратко: Постраничный просмотр и края файла.
  - Статус: Пройдено с пробелами
  - Заметка: 06.12.2026 закрыта по просьбе без выполнения заданий.

- **sort и uniq** — `labs/linux-basics/1.live-in-terminal/22.sort-uniq`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/22.sort-uniq
  - Кратко: Сортировка и сжатие повторов.
  - Статус: Пройдено с пробелами
  - Заметка: 06.12.2026 закрыта по просьбе без выполнения заданий.

- **Команда xargs** — `labs/linux-basics/1.live-in-terminal/23.xargs`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/23.xargs
  - Кратко: Подстановка строк ввода как аргументов команды.
  - Статус: Пройдено с пробелами
  - Заметка: 06.12.2026 упражнение 1 засчитано, упражнение 2 не засчитано, упражнения 3–5 и домашка 1–3 не сдавались.

- **tr и tee** — `labs/linux-basics/1.live-in-terminal/24.tr-and-tee`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/24.tr-and-tee
  - Кратко: Замена символов и запись потока сразу на экран и в файл.
  - Статус: Пройдено с пробелами
  - Заметка: Отдельной записи о сдаче нет. После темы 23 Максим сказал, что остальное прошёл отдельно.

- **diff и md5sum** — `labs/linux-basics/1.live-in-terminal/25.diff-and-md5sum`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/25.diff-and-md5sum
  - Кратко: Сравнение файлов и контрольная сумма.
  - Статус: Пройдено с пробелами
  - Заметка: Отдельной записи о сдаче нет. После темы 23 Максим сказал, что остальное прошёл отдельно.

- **tar и ln** — `labs/linux-basics/1.live-in-terminal/26.tar-and-ln`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal/26.tar-and-ln
  - Кратко: Архивы и ссылки.
  - Статус: Пройдено с пробелами
  - Заметка: Отдельной записи о сдаче нет. После темы 23 Максим сказал, что остальное прошёл отдельно.

### labs/linux-basics

- **Загрузка Linux: UEFI, GRUB, этапы boot** — `labs/linux-basics/boot`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/boot
  - Кратко: Процесс загрузки сервера с UEFI.
  - Статус: Не начато

### labs/linux-basics / disk

- **Диски: mount, umount и LVM** — `labs/linux-basics/disk/base-commands`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/disk/base-commands
  - Кратко: Базовые команды дисков и логические тома.
  - Статус: Не начато

- **Рекомендации по файловым системам** — `labs/linux-basics/disk/filesystem_recommendations`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/disk/filesystem_recommendations
  - Кратко: Какие ФС советуют для разных задач.
  - Статус: Не начато

- **Домашка: монтирование, LVM и swap** — `labs/linux-basics/disk/homework`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/disk/homework
  - Кратко: Вопросы и практика по дискам.
  - Статус: Не начато

- **Домашка: таблицы разделов и ФС** — `labs/linux-basics/disk/homework2`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/disk/homework2
  - Кратко: MBR, GPT и файловые системы.
  - Статус: Не начато

### labs/storage (рядом с дисками)

- **Модуль 1: procfs, sysfs, I/O scheduler, tmpfs** — `labs/storage/lab01#module-1`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/storage/lab01
  - Кратко: Виртуальные ФС и планировщик ввода-вывода.
  - Статус: Не начато

- **Модуль 2: разметка, ext4, xfs, fstab** — `labs/storage/lab01#module-2`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/storage/lab01
  - Кратко: GPT, файловые системы и постоянное монтирование.
  - Статус: Не начато

- **Модуль 3: Btrfs** — `labs/storage/lab01#module-3`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/storage/lab01
  - Кратко: RAID 1 Btrfs, субтома и снапшоты.
  - Статус: Не начато

- **Модуль 4: RAID mdadm** — `labs/storage/lab01#module-4`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/storage/lab01
  - Кратко: Программный RAID 5 и восстановление.
  - Статус: Не начато

- **Модуль 5: LVM поверх RAID** — `labs/storage/lab01#module-5`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/storage/lab01
  - Кратко: Тома, расширение, новая группа.
  - Статус: Не начато

- **Модуль 6: troubleshooting дисков** — `labs/storage/lab01#module-6`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/storage/lab01
  - Кратко: Место кончилось, удалённый файл, общая диагностика.
  - Статус: Не начато

### labs/linux-basics / networking

- **Конспект по сетям 1** — `labs/linux-basics/networking/abstract1`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/abstract1
  - Кратко: Вводный конспект: сеть и порты.
  - Статус: Не начато

- **Маршрутизация и DNAT** — `labs/linux-basics/networking/lab01-routing-dnat`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab01-routing-dnat
  - Кратко: Статическая маршрутизация и проброс портов.
  - Статус: Не начато

- **Балансировка HAProxy** — `labs/linux-basics/networking/lab02-loadbalancer`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab02-loadbalancer
  - Кратко: Балансировка трафика и отказ.
  - Статус: Не начато

- **VPN WireGuard** — `labs/linux-basics/networking/lab03-wireguard`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab03-wireguard
  - Кратко: Защищённые туннели WireGuard.
  - Статус: Не начато

- **VLAN 802.1q** — `labs/linux-basics/networking/lab04-vlan`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab04-vlan
  - Кратко: Тегирование трафика.
  - Статус: Не начато

- **DNS и DHCP на dnsmasq** — `labs/linux-basics/networking/lab05-dns-dhcp`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab05-dns-dhcp
  - Кратко: Внутренний DNS и DHCP.
  - Статус: Не начато

- **Сетевой мост Linux** — `labs/linux-basics/networking/lab06-linux-bridge`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab06-linux-bridge
  - Кратко: Мосты и изоляция L2.
  - Статус: Не начато

- **iptables и nftables** — `labs/linux-basics/networking/lab07-ip-nftables`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab07-ip-nftables
  - Кратко: Фильтрация трафика.
  - Статус: Не начато

- **Cloud NAT в GCP** — `labs/linux-basics/networking/lab08-gcp-cloud-nat`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab08-gcp-cloud-nat
  - Кратко: Облачный NAT.
  - Статус: Не начато

- **Traffic Control** — `labs/linux-basics/networking/lab09-traffic-control`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab09-traffic-control
  - Кратко: Эмуляция плохой сети.
  - Статус: Не начато

- **BGP с BIRD** — `labs/linux-basics/networking/lab10-bgp`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab10-bgp
  - Кратко: Динамическая маршрутизация.
  - Статус: Не начато

- **Сеть контейнера своими руками** — `labs/linux-basics/networking/lab11-mini-docker`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab11-mini-docker
  - Кратко: namespaces, bridge, veth, DNAT.
  - Статус: Не начато

- **Введение в CNI** — `labs/linux-basics/networking/lab12-cni-intro`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab12-cni-intro
  - Кратко: Плагины CNI изнутри.
  - Статус: Не начато

### labs/linux-basics

- **Управление ресурсами: swap** — `labs/linux-basics/resource-management`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/resource-management
  - Кратко: Увеличение размера swap.
  - Статус: Не начато

- **Пробный экзамен LFCS** — `labs/linux-basics/lfcs-mock-exam`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/lfcs-mock-exam
  - Кратко: 18 практических задач после терминала.
  - Статус: Не начато

- **Подготовка к Linux-скринингу** — `labs/linux-basics/linux-screening-prep`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/linux-screening-prep
  - Кратко: Загрузка, systemd, диски и смежные вопросы.
  - Статус: Не начато

### labs/linux-memory

- **Память: основы и инциденты** — `labs/linux-memory/lab01`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-memory/lab01
  - Кратко: free, vmstat, pmap, swap, OOM.
  - Статус: Не начато

- **Память: лимиты cgroup v2** — `labs/linux-memory/lab02`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-memory/lab02
  - Кратко: memory.max, memory.high, oom_score_adj.
  - Статус: Не начато

- **Transparent Hugepages и СУБД** — `labs/linux-memory/lab03`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-memory/lab03
  - Кратко: THP, CoW и базы данных.
  - Статус: Не начато

### labs/linux-cgroups

- **cgroup v2: CPU** — `labs/linux-cgroups/1.using-cgroup-v2-cpu`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-cgroups/1.using-cgroup-v2-cpu
  - Кратко: Ограничение процессора.
  - Статус: Не начато

- **cgroup v2: I/O** — `labs/linux-cgroups/2.using-cgroup-v2-io`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-cgroups/2.using-cgroup-v2-io
  - Кратко: Ограничение скорости записи на диск.
  - Статус: Не начато

- **cgroup v2: память** — `labs/linux-cgroups/3.using-cgroup-v2-mem`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-cgroups/3.using-cgroup-v2-mem
  - Кратко: Ограничение оперативной памяти.
  - Статус: Не начато

### labs/linux-processes

- **Лаба 00: основы процессов** — `labs/linux-processes/00-basics`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-processes/00-basics
  - Кратко: ps, /proc, дескрипторы, сигналы, systemd, зомби, фон, FIFO, strace, lsof.
  - Статус: Пройдено
  - Заметка: 20–21.12.2026 все задания 1–9 устно разобраны, задание 9 засчитано 7 из 7. Устное повторение лабы 00 завершено. 21.12.2026 пройден итоговый блиц-повтор по заданиям 1–9 (9 из 9). 22.12.2026 раздел `labs/linux-processes` полностью пройден (устное повторение). 22.12.2026 сдан итоговый блиц-экзамен по разделу `labs/linux-processes` (`00-basics` + `01-lab`): 8.5/10. Запись: `progress/2026-12-22-linux-processes-blitz-exam.md`.

- **Лаба 01: процессы, продвинутый уровень** — `labs/linux-processes/01-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-processes/01-lab
  - Кратко: fork/COW, демоны, realtime-сигналы, IPC, gdb/ptrace.
  - Статус: Пройдено
  - Заметка: 21–22.12.2026 все задания 1–15 из 15 устно пройдены, задание 15 засчитано 4 из 4. Лаба полностью пройдена (15 из 15). Раздел `labs/linux-processes` полностью пройден (устное повторение). 22.12.2026 сдан итоговый блиц-экзамен по разделу `labs/linux-processes` (`00-basics` + `01-lab`): 8.5/10. Запись лабы: `progress/2026-12-22-linux-processes-01-task-15.md`. Запись экзамена: `progress/2026-12-22-linux-processes-blitz-exam.md`. Конспект: `konspekty/linux-processes-01-lab.md`.

### labs/linux-troubleshooting

- **Диагностика CPU и RAM** — `labs/linux-troubleshooting/01-system-cpu-ram`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/01-system-cpu-ram
  - Кратко: Поиск процессов, которые едят процессор и память.
  - Статус: Не начато

- **Диски и ввод-вывод** — `labs/linux-troubleshooting/02-disk-io`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/02-disk-io
  - Кратко: Скрытые удалённые файлы и утечки места.
  - Статус: Не начато

- **Сеть и порты** — `labs/linux-troubleshooting/03-networking`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/03-networking
  - Кратко: Недоступные сервисы, ss, iptables.
  - Статус: Не начато

- **Логи и службы systemd** — `labs/linux-troubleshooting/04-logs-services`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/04-logs-services
  - Кратко: Упавшие сервисы и journalctl.
  - Статус: Не начато

- **Сертификаты SSL/TLS** — `labs/linux-troubleshooting/05-certificates`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/05-certificates
  - Кратко: Базовая работа с openssl.
  - Статус: Не начато

- **Трассировка strace** — `labs/linux-troubleshooting/06-advanced-tracing`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/06-advanced-tracing
  - Кратко: Системные вызовы проблемного процесса.
  - Статус: Не начато

- **Трафик tcpdump** — `labs/linux-troubleshooting/07-network-traffic`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/07-network-traffic
  - Кратко: Съём и разбор сетевого трафика.
  - Статус: Не начато

- **Аудит и пользователи** — `labs/linux-troubleshooting/08-audit-users`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/08-audit-users
  - Кратко: auditd и last.
  - Статус: Не начато

- **Тюнинг ядра** — `labs/linux-troubleshooting/09-kernel-tuning`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/09-kernel-tuning
  - Кратко: sysctl и лимиты.
  - Статус: Не начато

- **DNS: сеть есть, хост не виден** — `labs/linux-troubleshooting/10-dns`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/10-dns
  - Кратко: hosts, nsswitch, resolvectl.
  - Статус: Не начато

- **OOM и давление памяти** — `labs/linux-troubleshooting/11-oom-memory`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/11-oom-memory
  - Кратко: dmesg, oom_score_adj, pressure.
  - Статус: Не начато

- **Рассинхрон времени** — `labs/linux-troubleshooting/12-time-sync`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/12-time-sync
  - Кратко: timedatectl и chrony.
  - Статус: Не начато

- **Точки монтирования** — `labs/linux-troubleshooting/13-mounts`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/13-mounts
  - Кратко: busy, readonly, stale NFS.
  - Статус: Не начато

- **Too many open files** — `labs/linux-troubleshooting/14-ulimits-fd`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/14-ulimits-fd
  - Кратко: ulimit, prlimit, LimitNOFILE.
  - Статус: Не начато

## 2. Контейнеры

Тем в разделе: 33.

### labs/linux-process-isolation

- **Setup и проверка окружения** — `labs/linux-process-isolation/00-setup`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/00-setup
  - Кратко: Проверка ядра и установка утилит.
  - Статус: Не начато

- **chroot** — `labs/linux-process-isolation/01-chroot`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/01-chroot
  - Кратко: Свой rootfs и изоляция файловой системы.
  - Статус: Не начато

- **namespaces** — `labs/linux-process-isolation/02-namespaces`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/02-namespaces
  - Кратко: UTS, PID, MNT, NET, USER, IPC.
  - Статус: Не начато

- **pivot_root** — `labs/linux-process-isolation/03-pivot-root`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/03-pivot-root
  - Кратко: Безопасная смена корня.
  - Статус: Не начато

- **cgroups v2 в изоляции** — `labs/linux-process-isolation/04-cgroups-v2`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/04-cgroups-v2
  - Кратко: Лимиты CPU, памяти, PIDs.
  - Статус: Не начато

- **capabilities** — `labs/linux-process-isolation/05-capabilities`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/05-capabilities
  - Кратко: Дробление прав root.
  - Статус: Не начато

- **seccomp** — `labs/linux-process-isolation/06-seccomp`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/06-seccomp
  - Кратко: Фильтрация системных вызовов.
  - Статус: Не начато

- **AppArmor** — `labs/linux-process-isolation/07-apparmor`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/07-apparmor
  - Кратко: Мандатный контроль доступа.
  - Статус: Не начато

- **OverlayFS** — `labs/linux-process-isolation/08-overlayfs`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/08-overlayfs
  - Кратко: Слоистая файловая система.
  - Статус: Не начато

- **Сеть контейнеров** — `labs/linux-process-isolation/09-networking`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/09-networking
  - Кратко: veth, bridge, NAT.
  - Статус: Не начато

- **rootfs и systemd-nspawn** — `labs/linux-process-isolation/10-rootfs-and-nspawn`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/10-rootfs-and-nspawn
  - Кратко: Сборка rootfs и нативный runtime.
  - Статус: Не начато

- **Capstone: свой docker run** — `labs/linux-process-isolation/11-capstone`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/11-capstone
  - Кратко: Контейнер из bash на примитивах ядра.
  - Статус: Не начато

- **Rootless-контейнеры** — `labs/linux-process-isolation/12-rootless`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/12-rootless
  - Кратко: user namespace без root.
  - Статус: Не начато

- **OCI и runc** — `labs/linux-process-isolation/13-oci-runc`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/13-oci-runc
  - Кратко: Эталонный рантайм.
  - Статус: Не начато

- **eBPF** — `labs/linux-process-isolation/14-ebpf`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/14-ebpf
  - Кратко: Наблюдаемость изоляции.
  - Статус: Не начато

### labs/docker

- **Overview и установка** — `labs/docker/00-overview`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/00-overview
  - Кратко: Среда и понятия image, container, layer, registry.
  - Статус: Не начато

- **CLI и жизненный цикл** — `labs/docker/01-basics-cli`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/01-basics-cli
  - Кратко: stop и kill, коды выхода, docker events.
  - Статус: Не начато

- **Images и Dockerfile** — `labs/docker/02-images-dockerfile`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/02-images-dockerfile
  - Кратко: Сборка образа.
  - Статус: Не начато

- **Docker Compose** — `labs/docker/03-compose`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/03-compose
  - Кратко: Несколько контейнеров вместе.
  - Статус: Не начато

- **Storage** — `labs/docker/04-storage`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/04-storage
  - Кратко: volumes, bind mounts, tmpfs.
  - Статус: Не начато

- **Networking** — `labs/docker/05-networking`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/05-networking
  - Кратко: bridge, DNS, порты.
  - Статус: Не начато

- **Debug и troubleshooting** — `labs/docker/06-debug-troubleshooting`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/06-debug-troubleshooting
  - Кратко: Коды выхода и диагностика.
  - Статус: Не начато

- **Security и hardening** — `labs/docker/07-security`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/07-security
  - Кратко: non-root, read-only, capabilities.
  - Статус: Не начато

- **Advanced build** — `labs/docker/08-build-advanced`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/08-build-advanced
  - Кратко: multi-stage, buildx, cache.
  - Статус: Не начато

- **Registry и release** — `labs/docker/09-registry-release`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/09-registry-release
  - Кратко: Теги, digest, релизы.
  - Статус: Не начато

- **Operations и observability** — `labs/docker/10-operations-observability`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/10-operations-observability
  - Кратко: Лимиты, логи, Prometheus, Grafana.
  - Статус: Не начато

- **Production patterns** — `labs/docker/11-production-patterns`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/11-production-patterns
  - Кратко: blue/green, rollback, nginx proxy.
  - Статус: Не начато

- **Capstone проекты** — `labs/docker/12-capstone-projects`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/12-capstone-projects
  - Кратко: Финальные проекты курса Docker.
  - Статус: Не начато

- **CI/CD: GitLab CI/CD + Container Registry** — `labs/docker/13-cicd-github-actions`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/13-cicd-github-actions
  - Кратко: Сборка и публикация образа из CI.
  - Статус: Не начато

- **Docker Init и Dev Containers** — `labs/docker/14-docker-init-devcontainers`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/14-docker-init-devcontainers
  - Кратко: Старт проекта и среда разработки.
  - Статус: Не начато

- **Docker in Docker и Testcontainers** — `labs/docker/15-dind-testcontainers`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/15-dind-testcontainers
  - Кратко: Docker внутри Docker и тесты.
  - Статус: Не начато

- **Мост Docker → Kubernetes** — `labs/docker/16-docker-to-kubernetes`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/16-docker-to-kubernetes
  - Кратко: Переход от контейнера к кластеру.
  - Статус: Не начато

- **Mini Challenges** — `labs/docker/challenges`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/challenges
  - Кратко: Короткие дополнительные задачи Docker.
  - Статус: Не начато

## 3. Оркестрация

Тем в разделе: 34.

### labs/kubernetes / modules

- **Основы kubectl** — `labs/kubernetes/modules/01-kubectl-basics`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/01-kubectl-basics
  - Кратко: API, контексты, namespaces, диагностика.
  - Статус: Не начато

- **Жизненный цикл Pod** — `labs/kubernetes/modules/02-pods-lifecycle`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/02-pods-lifecycle
  - Кратко: init, probes, QoS/OOM.
  - Статус: Не начато

- **Workload-контроллеры** — `labs/kubernetes/modules/03-workloads`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/03-workloads
  - Кратко: Deployment, Job, CronJob, DaemonSet, StatefulSet.
  - Статус: Не начато

- **Сеть в Kubernetes** — `labs/kubernetes/modules/04-networking`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/04-networking
  - Кратко: Service, DNS, Ingress, NetworkPolicy.
  - Статус: Не начато

- **Хранилище** — `labs/kubernetes/modules/05-storage`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/05-storage
  - Кратко: volumes, PV/PVC, StatefulSet.
  - Статус: Не начато

- **Планирование подов** — `labs/kubernetes/modules/06-scheduling`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/06-scheduling
  - Кратко: nodeSelector, taints, affinity, quotas.
  - Статус: Не начато

- **Конфигурация и безопасность** — `labs/kubernetes/modules/07-config-security`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/07-config-security
  - Кратко: ConfigMap, Secret, RBAC.
  - Статус: Не начато

- **Наблюдаемость** — `labs/kubernetes/modules/08-observability`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/08-observability
  - Кратко: events, logs, metrics.
  - Статус: Не начато

- **Helm и GitOps** — `labs/kubernetes/modules/09-helm-gitops`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/09-helm-gitops
  - Кратко: Helm chart и Argo CD.
  - Статус: Не начато

- **Администрирование kubeadm** — `labs/kubernetes/modules/10-kubeadm-admin`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/10-kubeadm-admin
  - Кратко: cordon, drain, сертификаты.
  - Статус: Не начато

- **Автомасштабирование** — `labs/kubernetes/modules/11-autoscaling`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/11-autoscaling
  - Кратко: HPA, VPA, Cluster Autoscaler.
  - Статус: Не начато

- **Управление ресурсами** — `labs/kubernetes/modules/12-resource-management`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/12-resource-management
  - Кратко: QoS, PriorityClass, limits.
  - Статус: Не начато

- **Отказоустойчивость** — `labs/kubernetes/modules/13-resilience`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/13-resilience
  - Кратко: topologySpread, PDB.
  - Статус: Не начато

- **Pod Security Admission** — `labs/kubernetes/modules/14-pod-security-admission`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/14-pod-security-admission
  - Кратко: PSA и политики.
  - Статус: Не начато

- **NetworkPolicy с enforcement** — `labs/kubernetes/modules/15-network-policy-enforced`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/15-network-policy-enforced
  - Кратко: Микросегментация.
  - Статус: Не начато

- **Секреты** — `labs/kubernetes/modules/16-secrets-management`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/16-secrets-management
  - Кратко: Шифрование, Sealed Secrets, Vault.
  - Статус: Не начато

- **Метрики и алертинг** — `labs/kubernetes/modules/17-metrics-alerting`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/17-metrics-alerting
  - Кратко: Prometheus, Grafana, Alertmanager.
  - Статус: Не начато

- **Централизованные логи** — `labs/kubernetes/modules/18-centralized-logging`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/18-centralized-logging
  - Кратко: Loki, Promtail, LogQL.
  - Статус: Не начато

- **CRD и операторы** — `labs/kubernetes/modules/19-crd-operators`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/19-crd-operators
  - Кратко: Расширение API Kubernetes.
  - Статус: Не начато

- **Батч-нагрузки** — `labs/kubernetes/modules/20-batch-workflows`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/20-batch-workflows
  - Кратко: Job и CronJob.
  - Статус: Не начато

- **Stateful-системы** — `labs/kubernetes/modules/21-stateful-systems`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/21-stateful-systems
  - Кратко: CloudNativePG.
  - Статус: Не начато

- **Ingress и TLS** — `labs/kubernetes/modules/22-ingress-tls`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/22-ingress-tls
  - Кратко: HTTPS и cert-manager.
  - Статус: Не начато

- **Gateway API** — `labs/kubernetes/modules/23-gateway-api`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/23-gateway-api
  - Кратко: Новая модель входа трафика.
  - Статус: Не начато

- **Progressive Delivery** — `labs/kubernetes/modules/24-progressive-delivery`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/24-progressive-delivery
  - Кратко: Canary и Blue/Green.
  - Статус: Не начато

- **GitOps на масштабе** — `labs/kubernetes/modules/25-gitops-at-scale`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/25-gitops-at-scale
  - Кратко: Kustomize, ApplicationSet.
  - Статус: Не начато

- **Multi-tenancy и стоимость** — `labs/kubernetes/modules/28-cost-multitenancy`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/28-cost-multitenancy
  - Кратко: HNC, vcluster, FinOps.
  - Статус: Не начато

- **Жизненный цикл пода v2** — `labs/kubernetes/modules/29-pod-lifecycle-v2`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/29-pod-lifecycle-v2
  - Кратко: sidecars, resize.
  - Статус: Не начато

- **Трейсинг OpenTelemetry** — `labs/kubernetes/modules/30-tracing-otel`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/30-tracing-otel
  - Кратко: Tempo и связь с логами.
  - Статус: Не начато

### labs/kubernetes / projects

- **Project A: Platform Namespace** — `labs/kubernetes/projects/project-a-platform-namespace`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-a-platform-namespace
  - Кратко: Платформенный namespace.
  - Статус: Не начато

- **Project B: Stateful Service** — `labs/kubernetes/projects/project-b-stateful-service`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-b-stateful-service
  - Кратко: Сервис с состоянием, Redis.
  - Статус: Не начато

- **Project C: Incident Response** — `labs/kubernetes/projects/project-c-broken-cluster-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-c-broken-cluster-lab
  - Кратко: Диагностика сломанного кластера.
  - Статус: Не начато

- **Project D: Production Readiness** — `labs/kubernetes/projects/project-d-production-readiness`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-d-production-readiness
  - Кратко: Аудит готовности к проду.
  - Статус: Не начато

- **Project E: Secure Platform** — `labs/kubernetes/projects/project-e-secure-platform`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-e-secure-platform
  - Кратко: Защищённая мульти-тенант платформа.
  - Статус: Не начато

### labs/helm

- **Первая лаба Helm 3** — `labs/helm/1.first-helm3-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/helm/1.first-helm3-lab
  - Кратко: Деплой приложения в Kubernetes через Helm 3.
  - Статус: Не начато

## 4. Данные

Тем в разделе: 17.

### labs/sql-basics

- **SELECT** — `labs/sql-basics/modules/01-basic-select`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/01-basic-select
  - Кратко: Выборка, WHERE, ORDER BY, LIMIT.
  - Статус: Не начато

- **JOIN** — `labs/sql-basics/modules/02-joins`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/02-joins
  - Кратко: INNER JOIN и LEFT JOIN.
  - Статус: Не начато

- **Агрегация** — `labs/sql-basics/modules/03-aggregations`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/03-aggregations
  - Кратко: COUNT, SUM, AVG, GROUP BY, HAVING.
  - Статус: Не начато

- **DML** — `labs/sql-basics/modules/04-dml`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/04-dml
  - Кратко: INSERT, UPDATE, DELETE.
  - Статус: Не начато

- **Индексы** — `labs/sql-basics/modules/05-indexes`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/05-indexes
  - Кратко: EXPLAIN и CREATE INDEX.
  - Статус: Не начато

- **Бэкапы SQL** — `labs/sql-basics/modules/06-backups`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/06-backups
  - Кратко: pg_dump и pg_restore.
  - Статус: Не начато

- **Роли и права** — `labs/sql-basics/modules/07-roles-and-permissions`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/07-roles-and-permissions
  - Кратко: Управление доступом.
  - Статус: Не начато

- **CTE и представления** — `labs/sql-basics/modules/08-cte-and-views`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/08-cte-and-views
  - Кратко: Продвинутые выборки.
  - Статус: Не начато

### labs/postgresql

- **Установка PostgreSQL** — `labs/postgresql/modules/01-install-and-config`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/01-install-and-config
  - Кратко: postgresql.conf, pg_hba.conf, служба.
  - Статус: Не начато

- **Пользователи и роли** — `labs/postgresql/modules/02-users-roles`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/02-users-roles
  - Кратко: GRANT и REVOKE.
  - Статус: Не начато

- **Бэкап и восстановление** — `labs/postgresql/modules/03-backup-restore`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/03-backup-restore
  - Кратко: pg_dump, pg_restore.
  - Статус: Не начато

- **Обслуживание** — `labs/postgresql/modules/04-maintenance`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/04-maintenance
  - Кратко: VACUUM, ANALYZE.
  - Статус: Не начато

- **Тюнинг** — `labs/postgresql/modules/05-advanced-tuning`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/05-advanced-tuning
  - Кратко: postgresql.conf и pgbench.
  - Статус: Не начато

- **Пулинг соединений** — `labs/postgresql/modules/06-connection-pooling`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/06-connection-pooling
  - Кратко: PgBouncer, Odyssey.
  - Статус: Не начато

- **Потоковая репликация** — `labs/postgresql/modules/07-streaming-replication`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/07-streaming-replication
  - Кратко: Primary и replica, WAL.
  - Статус: Не начато

- **Высокая доступность** — `labs/postgresql/modules/08-high-availability`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/08-high-availability
  - Кратко: Patroni.
  - Статус: Не начато

- **Мониторинг PostgreSQL** — `labs/postgresql/modules/09-monitoring-alerting`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/09-monitoring-alerting
  - Кратко: postgres_exporter, Prometheus, Grafana.
  - Статус: Не начато

## 5. Интеграции

Тем в разделе: 8.

### labs/api

- **HTTP и curl** — `labs/api/modules/01-http-basics`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/01-http-basics
  - Кратко: Запрос, методы, коды, заголовки.
  - Статус: Не начато

- **JSON и jq** — `labs/api/modules/02-json-jq`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/02-json-jq
  - Кратко: Синтаксис JSON и фильтры jq.
  - Статус: Не начато

- **REST и документация** — `labs/api/modules/03-rest-api-docs`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/03-rest-api-docs
  - Кратко: CRUD и чтение OpenAPI.
  - Статус: Не начато

- **Postman** — `labs/api/modules/04-postman`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/04-postman
  - Кратко: Коллекции, environment, тесты.
  - Статус: Не начато

- **Аутентификация** — `labs/api/modules/05-auth`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/05-auth
  - Кратко: API key, Basic, JWT.
  - Статус: Не начато

- **Интеграции и разбор сбоев** — `labs/api/modules/06-integrations-troubleshooting`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/06-integrations-troubleshooting
  - Кратко: Вебхуки и инциденты.
  - Статус: Не начато

- **Capstone: Jira Service Management** — `labs/api/modules/07-jira-capstone`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/07-jira-capstone
  - Кратко: Реальный SaaS API.
  - Статус: Не начато

- **Сеть, TLS, 5xx** — `labs/api/modules/08-network-tls-5xx`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/08-network-tls-5xx
  - Кратко: Сертификаты, 502/503/504, CORS.
  - Статус: Не начато

## 6. Автоматизация

Тем в разделе: 49.

### labs/ansible

- **Простой playbook: веб-сервер** — `labs/ansible/1.easy-playbook`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/1.easy-playbook
  - Кратко: Первый playbook.
  - Статус: Не начато

- **Многострочные строки** — `labs/ansible/2.multiline-string-handling`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/2.multiline-string-handling
  - Кратко: Работа с многострочным текстом.
  - Статус: Не начато

- **Nginx с TLS** — `labs/ansible/3.ansible-lab-nginx-tls-with-questions`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/3.ansible-lab-nginx-tls-with-questions
  - Кратко: Настройка Nginx и TLS.
  - Статус: Не начато

- **Inventory** — `labs/ansible/4.ansible-inventory`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/4.ansible-inventory
  - Кратко: Список управляемых хостов.
  - Статус: Не начато

- **Переменные и факты** — `labs/ansible/5.ansible-vars-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/5.ansible-vars-lab
  - Кратко: vars и facts.
  - Статус: Не начато

- **Переменные, часть 2** — `labs/ansible/6.ansible-vars-lab-2`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/6.ansible-vars-lab-2
  - Кратко: Ещё практика переменных.
  - Статус: Не начато

- **Отладка сценариев** — `labs/ansible/7.ansible-debug-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/7.ansible-debug-lab
  - Кратко: debug.
  - Статус: Не начато

- **Отладка, часть 2** — `labs/ansible/8.ansible-debug-lab-2`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/8.ansible-debug-lab-2
  - Кратко: Теги, синтаксис, изменения файлов.
  - Статус: Не начато

- **Роли** — `labs/ansible/9.ansible-roles-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/9.ansible-roles-lab
  - Кратко: Масштабирование через роли.
  - Статус: Не начато

- **Продвинутые роли** — `labs/ansible/10.ansible-advanced-roles-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/10.ansible-advanced-roles-lab
  - Кратко: Расширенные роли.
  - Статус: Не начато

- **Сложные сценарии** — `labs/ansible/11.ansible-complex-scenarios-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/11.ansible-complex-scenarios-lab
  - Кратко: Комплексные playbook.
  - Статус: Не начато

- **Хосты, задачи и handlers** — `labs/ansible/12.ansible-hosts-tasks-handlers-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/12.ansible-hosts-tasks-handlers-lab
  - Кратко: Управление хостами и обработчиками.
  - Статус: Не начато

- **Dockerfile через Ansible** — `labs/ansible/13.ansible-dockerfile-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/13.ansible-dockerfile-lab
  - Кратко: Сборка образа.
  - Статус: Не начато

- **docker-compose через Ansible** — `labs/ansible/14.ansible-docker-compose-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/14.ansible-docker-compose-lab
  - Кратко: Первый compose-сценарий.
  - Статус: Не начато

- **docker-compose, часть 2** — `labs/ansible/15.ansible-docker-compose-lab-2`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/15.ansible-docker-compose-lab-2
  - Кратко: Продолжение compose.
  - Статус: Не начато

- **docker-compose, часть 3** — `labs/ansible/16.ansible-docker-compose-lab-3`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/16.ansible-docker-compose-lab-3
  - Кратко: Ещё compose.
  - Статус: Не начато

- **Molecule** — `labs/ansible/17.ansible-molecule-lab1`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/17.ansible-molecule-lab1
  - Кратко: Тестирование ролей.
  - Статус: Не начато

- **Статический анализ** — `labs/ansible/18.ansible-static-analysis-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/18.ansible-static-analysis-lab
  - Кратко: Проверка кода Ansible.
  - Статус: Не начато

- **Верификаторы Molecule** — `labs/ansible/19.ansible-static-analysis-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/19.ansible-static-analysis-lab
  - Кратко: Проверки через Molecule.
  - Статус: Не начато

- **Комплексное задание** — `labs/ansible/20.ansible-comprehensive-assignment-lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/20.ansible-comprehensive-assignment-lab
  - Кратко: Повторение Ansible и Molecule.
  - Статус: Не начато

### labs/git

- **Ветвление в Git** — `labs/git/3.git_branching/1.git_branching_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/1.git_branching_lab
  - Кратко: Ветвление в Git.
  - Статус: Не начато

- **Ветвление и слияние** — `labs/git/3.git_branching/2.git_branching_and_merging_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/2.git_branching_and_merging_lab
  - Кратко: Ветвление и слияние.
  - Статус: Не начато

- **Управление ветками** — `labs/git/3.git_branching/3.git_branch_management_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/3.git_branch_management_lab
  - Кратко: Управление ветками.
  - Статус: Не начато

- **Работа с ветками** — `labs/git/3.git_branching/4.git_branching_workflows_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/4.git_branching_workflows_lab
  - Кратко: Работа с ветками.
  - Статус: Не начато

- **Удалённые ветки** — `labs/git/3.git_branching/5.git_remote_branches_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/5.git_remote_branches_lab
  - Кратко: Удалённые ветки.
  - Статус: Не начато

- **Перебазирование** — `labs/git/3.git_branching/6.git_rebase_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/6.git_rebase_lab
  - Кратко: Перебазирование.
  - Статус: Не начато

- **Протоколы Git** — `labs/git/4.git_on_the_server/1.git_protocols_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/1.git_protocols_lab
  - Кратко: Протоколы Git.
  - Статус: Не начато

- **Установка Git на сервер** — `labs/git/4.git_on_the_server/2.git_server_installation_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/2.git_server_installation_lab
  - Кратко: Установка Git на сервер.
  - Статус: Не начато

- **SSH-ключ для Git** — `labs/git/4.git_on_the_server/3.git_ssh_key_generation_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/3.git_ssh_key_generation_lab
  - Кратко: SSH-ключ для Git.
  - Статус: Не начато

- **Настройка сервера Git** — `labs/git/4.git_on_the_server/4.git_server_setup_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/4.git_server_setup_lab
  - Кратко: Настройка сервера Git.
  - Статус: Не начато

- **Git-демон** — `labs/git/4.git_on_the_server/5.git_daemon_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/5.git_daemon_lab
  - Кратко: Git-демон.
  - Статус: Не начато

- **Smart HTTP** — `labs/git/4.git_on_the_server/6.git_smart_http_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/6.git_smart_http_lab
  - Кратко: Smart HTTP.
  - Статус: Не начато

- **GitWeb** — `labs/git/4.git_on_the_server/7.git_web_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/7.git_web_lab
  - Кратко: GitWeb.
  - Статус: Не начато

- **GitLab** — `labs/git/4.git_on_the_server/8.gitlab_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/8.gitlab_lab
  - Кратко: GitLab.
  - Статус: Не начато

- **Выбор ревизии** — `labs/git/7.git_tools/1.git_revision_selection`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/1.git_revision_selection
  - Кратко: Выбор ревизии.
  - Статус: Не начато

- **Интерактивное индексирование** — `labs/git/7.git_tools/2.git_interactive_staging`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/2.git_interactive_staging
  - Кратко: Интерактивное индексирование.
  - Статус: Не начато

- **stash и clean** — `labs/git/7.git_tools/3.git_stash_and_clean_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/3.git_stash_and_clean_lab
  - Кратко: stash и clean.
  - Статус: Не начато

- **Подпись в Git** — `labs/git/7.git_tools/4.git_signing_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/4.git_signing_lab
  - Кратко: Подпись в Git.
  - Статус: Не начато

- **Поиск** — `labs/git/7.git_tools/5.git_searching`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/5.git_searching
  - Кратко: Поиск.
  - Статус: Не начато

- **Интерактивное индексирование, продолжение** — `labs/git/7.git_tools/6.git_interactive_indexing`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/6.git_interactive_indexing
  - Кратко: Интерактивное индексирование, продолжение.
  - Статус: Не начато

- **reset** — `labs/git/7.git_tools/7.git_reset_lab`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/7.git_reset_lab
  - Кратко: reset.
  - Статус: Не начато

- **Продвинутое слияние** — `labs/git/7.git_tools/8.git_advanced-merging`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/8.git_advanced-merging
  - Кратко: Продвинутое слияние.
  - Статус: Не начато

- **rerere** — `labs/git/7.git_tools/9.git_rerere`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/9.git_rerere
  - Кратко: rerere.
  - Статус: Не начато

- **Поиск ошибок с помощью Git** — `labs/git/7.git_tools/10.git_debugging_with_git`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/10.git_debugging_with_git
  - Кратко: Поиск ошибок с помощью Git.
  - Статус: Не начато

- **Подмодули** — `labs/git/7.git_tools/11.git_submodules`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/11.git_submodules
  - Кратко: Подмодули.
  - Статус: Не начато

- **Пакеты Git** — `labs/git/7.git_tools/12.git_bundling`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/12.git_bundling
  - Кратко: Пакеты Git.
  - Статус: Не начато

- **Замена объектов** — `labs/git/7.git_tools/13.git_replace`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/13.git_replace
  - Кратко: Замена объектов.
  - Статус: Не начато

- **Хранилище учётных данных** — `labs/git/7.git_tools/14.git_credential_storage`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/14.git_credential_storage
  - Кратко: Хранилище учётных данных.
  - Статус: Не начато

### labs/bash

- **Циклы и условия в Bash** — `labs/bash/1.lab_bash_loops_conditions`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/bash/1.lab_bash_loops_conditions
  - Кратко: if, циклы и проверка скрипта.
  - Статус: Не начато

## 7. Контрольная точка

Тем в разделе: 14.

### labs/devops-junior-screening

- **Подготовка стенда** — `labs/devops-junior-screening/00-setup`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/00-setup
  - Кратко: Стенд для скрининга.
  - Статус: Не начато

- **Linux baseline** — `labs/devops-junior-screening/01-linux-baseline`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/01-linux-baseline
  - Кратко: systemd, users, ssh, sudo.
  - Статус: Не начато

- **Сеть и firewall** — `labs/devops-junior-screening/02-networking-firewall`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/02-networking-firewall
  - Кратко: IP, routing, NAT, firewall.
  - Статус: Не начато

- **Ansible baseline** — `labs/devops-junior-screening/03-ansible-baseline`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/03-ansible-baseline
  - Кратко: playbooks, roles, inventory.
  - Статус: Не начато

- **Виртуализация и контейнеры** — `labs/devops-junior-screening/04-virtualization`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/04-virtualization
  - Кратко: KVM или Docker.
  - Статус: Не начато

- **Метрики** — `labs/devops-junior-screening/05-observability-metrics`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/05-observability-metrics
  - Кратко: Prometheus, node_exporter, Grafana.
  - Статус: Не начато

- **Логи** — `labs/devops-junior-screening/06-observability-logs`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/06-observability-logs
  - Кратко: Loki и Promtail.
  - Статус: Не начато

- **Секреты и Vault** — `labs/devops-junior-screening/07-secrets-vault`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/07-secrets-vault
  - Кратко: Least privilege и HashiCorp Vault.
  - Статус: Не начато

- **Backup restic** — `labs/devops-junior-screening/08-backup-restic`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/08-backup-restic
  - Кратко: Резервные копии.
  - Статус: Не начато

- **ZFS snapshots** — `labs/devops-junior-screening/09-zfs-snapshots`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/09-zfs-snapshots
  - Кратко: datasets и snapshots.
  - Статус: Не начато

- **WireGuard VPN** — `labs/devops-junior-screening/10-wireguard-vpn`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/10-wireguard-vpn
  - Кратко: VPN.
  - Статус: Не начато

- **Git workflow** — `labs/devops-junior-screening/11-git-workflow`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/11-git-workflow
  - Кратко: PR, review, роли.
  - Статус: Не начато

- **Документация** — `labs/devops-junior-screening/12-documentation`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/12-documentation
  - Кратко: README, runbook, postmortem, ADR.
  - Статус: Не начато

- **FINAL-TEST** — `labs/devops-junior-screening/FINAL-TEST`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/FINAL-TEST
  - Кратко: Итоговое тестовое скрининга, 60–90 минут.
  - Статус: Не начато

## Дополнительно

Эти материалы не входят в основной процент. Названия взяты из репозитория ментора или из прошлого обучения, если отдельного раздела у ментора нет.

Тем в разделе: 22.

- **Capstone Aegis** — `aegis-capstone`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/aegis-capstone
  - Кратко: Проект Azure + Terraform + Ansible.
  - Статус: Не начато

- **Вопросы к собеседованию по Ansible** — `ansible-interview-questions`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/ansible-interview-questions
  - Кратко: Q&A, не лабораторная.
  - Статус: Не начато

- **Вопросы к собеседованию по Kubernetes** — `k8s-new/k8s-interviews`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/k8s-new/k8s-interviews
  - Кратко: Теория для собеса.
  - Статус: Не начато

- **Теория Kubernetes** — `k8s-new/k8s-theory`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/k8s-new/k8s-theory
  - Кратко: Учебная теория, не лабы из labs/kubernetes.
  - Статус: Не начато

- **Трек bash_scripts level0–level7** — `bash_scripts`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/bash_scripts
  - Кратко: Пошаговые задания, не папка labs/bash.
  - Статус: Не начато

- **Демо к курсу process** — `process`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/process
  - Кратко: daemon, sighup, зомби и скрипты.
  - Статус: Не начато

- **Cloud: Azure** — `cloud/azure`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/cloud/azure
  - Кратко: Гайды и selfhosted-материалы.
  - Статус: Не начато

- **Путь к CKA/CKAD/CKS** — `way-to-SKA`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/way-to-SKA
  - Кратко: Подготовка к сертификации Kubernetes.
  - Статус: Не начато

- **DevSecOps** — `dev-sec-ops`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/dev-sec-ops
  - Кратко: Учебные материалы курса DevSecOps.
  - Статус: Не начато

- **Итоговое проверочное задание** — `final-assignment`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/final-assignment
  - Кратко: Диски, память, сеть и изоляция вместе.
  - Статус: Не начато

- **Linux administration: swap и CPU** — `la`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/la
  - Кратко: Вспомогательные скрипты la.
  - Статус: Не начато

- **Ссылки** — `links`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/links
  - Кратко: Коллекция ссылок.
  - Статус: Не начато

- **Генерация логов** — `generate-logs`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/generate-logs
  - Кратко: Утилиты для учебных логов.
  - Статус: Не начато

- **Учебные базы** — `labs/test-databases`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/test-databases
  - Кратко: Скрипты демо-баз, не курс SQL.
  - Статус: Не начато

- **Стенд Kubespray** — `labs/kubernetes/cluster-kubespray`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/cluster-kubespray
  - Кратко: Установка кластера, не учебный модуль.
  - Статус: Не начато

- **Стенд GKE** — `labs/kubernetes/cluster-gke`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/cluster-gke
  - Кратко: Материалы кластера GKE.
  - Статус: Не начато

- **Документы курса Docker** — `labs/docker/docs`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/docs
  - Кратко: Справка курса, не глава.
  - Статус: Не начато

- **Legacy курса Docker** — `labs/docker/legacy`
  - Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/legacy
  - Кратко: Старый контент.
  - Статус: Не начато

- **Nginx** — `previous/nginx`
  - Ссылка: отдельного пути в репозитории ментора нет
  - Кратко: Отдельного раздела в репозитории ментора нет. Nginx встречается внутри ansible lab 3, docker production и прошлого экзамена Linux.
  - Статус: Не начато

- **Мониторинг** — `previous/monitoring`
  - Ссылка: отдельного пути в репозитории ментора нет
  - Кратко: Отдельного общего раздела нет. Метрики есть в docker, kubernetes, postgresql и screening.
  - Статус: Не начато

- **CI/CD** — `previous/cicd`
  - Ссылка: отдельного пути в репозитории ментора нет
  - Кратко: Отдельного общего трека нет. Есть глава labs/docker/13-cicd-github-actions.
  - Статус: Не начато

- **Локальные ИИ** — `previous/local-ai`
  - Ссылка: отдельного пути в репозитории ментора нет
  - Кратко: В репозитории ментора отдельного раздела нет.
  - Статус: Не начато

## Ранее сданные задания

Это прошлый формат обучения, не разделы репозитория ментора. Отметку «Linux сдан 30 ноября 2026» нельзя переносить на все папки `labs/linux-basics`.

По конспектам в репозитории [iMprov00/-Devops](https://github.com/iMprov00/-Devops):

- Задание №1 «Новенькие в отделе» — сдано 16.11.2026.
- Задание №2 «Ночной сервис» — основная часть сдана 17.11.2026; задание со звёздочкой тогда не было сдано.
- Задание №3 «Куда пропало место?» — разобрано с недочётами, полная сдача в конспекте не подтверждена.
- Задание №4 «Утренний осмотр сервера» — 20.11.2026 пройдено с недочётами.
- Задание №5 «Сервер пингуется, а сайт не открывается» — 20.11.2026 сдано.
- Задание №6 — отдельного конспекта с названием в репозитории записей нет.
- Задание №7 — приёмка учебного сервера; конспект повторения от 24.11.2026.
- Практика ops-statusboard — 25.11.2026, с подсказками.
- Практика lab-logfeed — 30.11.2026, с меньшей подсказкой.
- Итоговый экзамен Linux lab-announce — сдан 30.11.2026, включая устный тест.

В прежнем роадмапе Linux был отмечен как сданный 30.11.2026 по заданиям №0–№7, практикам и итоговому экзамену. Задания №0 в конспектах отдельно не названо.

Конспекты прошлого трека лежат в `konspekty/ранее-linux/`.
