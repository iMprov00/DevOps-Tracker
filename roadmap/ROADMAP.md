# Роадмап Максима: путь к Junior DevOps

Цель: уверенный Junior DevOps.

Основа — репозиторий ментора [dedanimalfarm/lern](https://github.com/dedanimalfarm/lern), ветка `main`, папка `labs/`. Сквозной порядок взят из `labs/LABS-ROADMAP.md`, раздел «Уровень монорепо», и уточнён так: после Kubernetes идёт Helm, контрольная точка стоит в конце, а `storage` поставлен рядом с темами Linux о дисках.

## Общий прогресс

- Пройдено: **1**
- Всего тем основной шкалы: **200**
- Процент: **0.5%**
- Повторение: **2** (в процент не входят)
- Пройдено с пробелами: **0** (в процент не входят)

В процент входят только темы основной шкалы со статусом «Пройдено». Разделы «Дополнительно» и «Ранее сданные задания» процент не меняют.

Тем в разделах основной шкалы:

- 1. Linux — 44
- 2. Контейнеры — 34
- 3. Оркестрация — 34
- 4. Данные — 17
- 5. Интеграции — 8
- 6. Автоматизация — 49
- 7. Контрольная точка — 14

## Где Максим сейчас

На 20 декабря 2026 Максим повторяет процессы Linux:

- `labs/linux-processes/00-basics` — Повторение
- `labs/linux-processes/01-lab` — Повторение

Раздел `labs/linux-basics/1.live-in-terminal` отмечен как пройденный. Остальные темы основной шкалы пока не начаты.

## Статусы

- **Не начато** — тему ещё не начинали.
- **В процессе** — тему начали, но ещё не закрыли.
- **Повторение** — тему сейчас повторяют. В процент она не входит.
- **Пройдено** — тему закрыли полностью.
- **Пройдено с пробелами** — тему закрыли, но часть заданий не засчитали. В процент она не входит.

## 1. Linux

Тем в разделе: 44.

Сначала основы linux-basics, рядом с дисками стоит storage, затем память, cgroups, процессы и troubleshooting.

- Порядок внутри linux-basics: терминал, загрузка, диски, сеть, ресурсы и остальные разделы папки.
- В папке networking есть конспект abstract1 и файл EXAM_REVIEW.md. Это не отдельные лабораторные, в прогресс они не входят.
- Папка labs/linux-basics/scripts содержит проверки, отдельной темой не считается.
- Упражнения внутри 1.live-in-terminal: 0.man-and-help, 1.ls-and-history(wadd), 2.wc, 3.pipe, 4.grep, 5.echo-and-redirection, 6.echo-and-var, 7.mkdir-and-rmdir, 8.cp-and-mv, 9.cat-and-more, 10.head-and-tail, 11.chmod-and-chown, 12.find-and-locate, 13.vi-and-vim, 14.useradd-and-groupadd, 15.chattr-and-lsattr, 16.stat-and-file, 17.which-type-whereis, 18.sed, 19.cut-and-paste, 20.awk, 21.less-tail-head, 22.sort-uniq, 23.xargs, 24.tr-and-tee, 25.diff-and-md5sum, 26.tar-and-ln. Внутри 1.ls-and-history(wadd) лежит сертификация ls.

### Работа в терминале Linux

- Идентификатор: `labs/linux-basics/1.live-in-terminal`
- Путь: `labs/linux-basics/1.live-in-terminal`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/1.live-in-terminal
- Кратко: Базовые команды терминала: справка, файлы, права, текст, архивы и пользователи. Внутри упражнения 0–26 и сертификация ls «The Lord of the LiSt».
- Статус: Пройдено
- Пометка: 20.12.2026 Максим отметил раздел как пройденный. Внутренние упражнения отдельно в прогресс не входят.

### Загрузка Linux-сервера с UEFI

- Идентификатор: `labs/linux-basics/boot`
- Путь: `labs/linux-basics/boot`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/boot
- Кратко: Этапы загрузки сервера: UEFI, ядро, службы и типичные проблемы старта.
- Статус: Не начато

### Диски: mount, umount и LVM

- Идентификатор: `labs/linux-basics/disk/base-commands`
- Путь: `labs/linux-basics/disk/base-commands`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/disk/base-commands
- Кратко: Монтирование дисков и основы LVM: тома, группы и снимки.
- Статус: Не начато

### Рекомендации по файловым системам

- Идентификатор: `labs/linux-basics/disk/filesystem_recommendations`
- Путь: `labs/linux-basics/disk/filesystem_recommendations`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/disk/filesystem_recommendations
- Кратко: Какие файловые системы и утилиты выбирать для разных задач.
- Статус: Не начато

### Домашнее задание: диски, LVM и swap

- Идентификатор: `labs/linux-basics/disk/homework`
- Путь: `labs/linux-basics/disk/homework`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/disk/homework
- Кратко: Практика монтирования, LVM и файла подкачки на Debian.
- Статус: Не начато

### Домашнее задание: таблицы разделов и файловые системы

- Идентификатор: `labs/linux-basics/disk/homework2`
- Путь: `labs/linux-basics/disk/homework2`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/disk/homework2
- Кратко: Закрепление разметки диска и выбора файловой системы.
- Статус: Не начато

### Управление дисковой подсистемой Linux

- Идентификатор: `labs/storage/lab01`
- Путь: `labs/storage/lab01`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/storage/lab01
- Кратко: Одна лабораторная из шести модулей: виртуальные ФС, ext4/xfs, Btrfs, RAID mdadm, LVM и разбор дисковых инцидентов.
- Статус: Не начато
- Пометка: Место выбрано по смыслу: в сквозном порядке labs/LABS-ROADMAP.md папка storage отдельно не названа, поэтому она стоит рядом с темами Linux о дисках.

### Статическая маршрутизация и DNAT

- Идентификатор: `labs/linux-basics/networking/lab01-routing-dnat`
- Путь: `labs/linux-basics/networking/lab01-routing-dnat`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab01-routing-dnat
- Кратко: Маршруты, сетевые пространства имён и проброс портов через DNAT.
- Статус: Не начато

### Балансировка трафика и отказ

- Идентификатор: `labs/linux-basics/networking/lab02-loadbalancer`
- Путь: `labs/linux-basics/networking/lab02-loadbalancer`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab02-loadbalancer
- Кратко: HAProxy: распределение запросов и поведение при отказе узла.
- Статус: Не начато

### Защищённые VPN-туннели WireGuard

- Идентификатор: `labs/linux-basics/networking/lab03-wireguard`
- Путь: `labs/linux-basics/networking/lab03-wireguard`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab03-wireguard
- Кратко: Поднять VPN-туннель WireGuard и проверить связь.
- Статус: Не начато

### Тегирование трафика 802.1q

- Идентификатор: `labs/linux-basics/networking/lab04-vlan`
- Путь: `labs/linux-basics/networking/lab04-vlan`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab04-vlan
- Кратко: VLAN и схема router-on-a-stick.
- Статус: Не начато

### Внутренний DNS и DHCP

- Идентификатор: `labs/linux-basics/networking/lab05-dns-dhcp`
- Путь: `labs/linux-basics/networking/lab05-dns-dhcp`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab05-dns-dhcp
- Кратко: Локальный DNS и выдача адресов через dnsmasq.
- Статус: Не начато

### Сетевые мосты и изоляция L2

- Идентификатор: `labs/linux-basics/networking/lab06-linux-bridge`
- Путь: `labs/linux-basics/networking/lab06-linux-bridge`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab06-linux-bridge
- Кратко: Мост Linux, изоляция канального уровня и NAT.
- Статус: Не начато

### Фильтрация трафика и межсетевые экраны

- Идентификатор: `labs/linux-basics/networking/lab07-ip-nftables`
- Путь: `labs/linux-basics/networking/lab07-ip-nftables`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab07-ip-nftables
- Кратко: iptables, nftables, conntrack и ограничение скорости.
- Статус: Не начато

### Облачный NAT в Google Cloud

- Идентификатор: `labs/linux-basics/networking/lab08-gcp-cloud-nat`
- Путь: `labs/linux-basics/networking/lab08-gcp-cloud-nat`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab08-gcp-cloud-nat
- Кратко: Cloud NAT в GCP. Для работы нужен облачный аккаунт, ресурсы могут быть платными.
- Статус: Не начато

### Эмуляция плохой сети

- Идентификатор: `labs/linux-basics/networking/lab09-traffic-control`
- Путь: `labs/linux-basics/networking/lab09-traffic-control`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab09-traffic-control
- Кратко: Задержки, потери и ограничение полосы через tc и netem.
- Статус: Не начато

### Динамическая BGP-маршрутизация

- Идентификатор: `labs/linux-basics/networking/lab10-bgp`
- Путь: `labs/linux-basics/networking/lab10-bgp`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab10-bgp
- Кратко: BGP на Linux с маршрутизатором BIRD.
- Статус: Не начато

### Контейнерная сеть своими руками

- Идентификатор: `labs/linux-basics/networking/lab11-mini-docker`
- Путь: `labs/linux-basics/networking/lab11-mini-docker`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab11-mini-docker
- Кратко: Собрать простую контейнерную сеть из namespaces, bridge, veth и DNAT.
- Статус: Не начато

### CNI-плагины изнутри

- Идентификатор: `labs/linux-basics/networking/lab12-cni-intro`
- Путь: `labs/linux-basics/networking/lab12-cni-intro`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/networking/lab12-cni-intro
- Кратко: Как плагин CNI добавляет и убирает сеть контейнера.
- Статус: Не начато

### Управление ресурсами: увеличение swap

- Идентификатор: `labs/linux-basics/resource-management`
- Путь: `labs/linux-basics/resource-management`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/resource-management
- Кратко: В папке лежит инструкция swap-setup.md: как увеличить файл подкачки.
- Статус: Не начато

### Пробный экзамен в формате LFCS

- Идентификатор: `labs/linux-basics/lfcs-mock-exam`
- Путь: `labs/linux-basics/lfcs-mock-exam`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/lfcs-mock-exam
- Кратко: 18 практических задач на базовые команды терминала. Это проверка навыков, а не полный экзамен LFCS.
- Статус: Не начато

### Подготовка к Linux-скринингу

- Идентификатор: `labs/linux-basics/linux-screening-prep`
- Путь: `labs/linux-basics/linux-screening-prep`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-basics/linux-screening-prep
- Кратко: Повторение загрузки, процессов и других базовых тем Linux перед проверкой.
- Статус: Не начато

### Управление памятью в Linux: основы и инциденты

- Идентификатор: `labs/linux-memory/lab01`
- Путь: `labs/linux-memory/lab01`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-memory/lab01
- Кратко: Как смотреть память процесса и системы: free, vmstat, pmap, swap и OOM.
- Статус: Не начато

### Ограничение памяти через cgroup v2

- Идентификатор: `labs/linux-memory/lab02`
- Путь: `labs/linux-memory/lab02`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-memory/lab02
- Кратко: Лимиты memory.max и memory.high и поведение при нехватке памяти.
- Статус: Не начато

### Transparent Hugepages и СУБД

- Идентификатор: `labs/linux-memory/lab03`
- Путь: `labs/linux-memory/lab03`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-memory/lab03
- Кратко: Большие страницы памяти и почему они важны для баз данных.
- Статус: Не начато

### Ограничение CPU через cgroup v2

- Идентификатор: `labs/linux-cgroups/1.using-cgroup-v2-cpu`
- Путь: `labs/linux-cgroups/1.using-cgroup-v2-cpu`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-cgroups/1.using-cgroup-v2-cpu
- Кратко: Создать группу cgroup и ограничить процессорное время процесса.
- Статус: Не начато

### Ограничение записи на диск через cgroups

- Идентификатор: `labs/linux-cgroups/2.using-cgroup-v2-io`
- Путь: `labs/linux-cgroups/2.using-cgroup-v2-io`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-cgroups/2.using-cgroup-v2-io
- Кратко: Ограничить скорость записи процесса на диск.
- Статус: Не начато

### Ограничение оперативной памяти через cgroups

- Идентификатор: `labs/linux-cgroups/3.using-cgroup-v2-mem`
- Путь: `labs/linux-cgroups/3.using-cgroup-v2-mem`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-cgroups/3.using-cgroup-v2-mem
- Кратко: Поставить лимит памяти и проверить, что процесс его соблюдает.
- Статус: Не начато

### Основы процессов в Linux

- Идентификатор: `labs/linux-processes/00-basics`
- Путь: `labs/linux-processes/00-basics`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-processes/00-basics
- Кратко: Как увидеть процессы: PID, файловые дескрипторы, сигналы, демоны и команды ps, /proc, kill, strace, lsof.
- Статус: Повторение

### Процессы и управление ими: продвинутый уровень

- Идентификатор: `labs/linux-processes/01-lab`
- Путь: `labs/linux-processes/01-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-processes/01-lab
- Кратко: Устройство процесса в ядре, fork, сигналы, демоны, IPC и отладка.
- Статус: Повторение

### Диагностика процессора и памяти

- Идентификатор: `labs/linux-troubleshooting/01-system-cpu-ram`
- Путь: `labs/linux-troubleshooting/01-system-cpu-ram`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/01-system-cpu-ram
- Кратко: Найти процессы, которые съедают CPU и RAM.
- Статус: Не начато

### Диски и ввод-вывод

- Идентификатор: `labs/linux-troubleshooting/02-disk-io`
- Путь: `labs/linux-troubleshooting/02-disk-io`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/02-disk-io
- Кратко: Найти скрытые удалённые файлы и утечки места на диске.
- Статус: Не начато

### Сеть и порты

- Идентификатор: `labs/linux-troubleshooting/03-networking`
- Путь: `labs/linux-troubleshooting/03-networking`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/03-networking
- Кратко: Понять, почему сетевой сервис или порт недоступен.
- Статус: Не начато

### Логи и службы systemd

- Идентификатор: `labs/linux-troubleshooting/04-logs-services`
- Путь: `labs/linux-troubleshooting/04-logs-services`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/04-logs-services
- Кратко: Разобрать упавшую службу по журналу journalctl.
- Статус: Не начато

### Сертификаты SSL/TLS

- Идентификатор: `labs/linux-troubleshooting/05-certificates`
- Путь: `labs/linux-troubleshooting/05-certificates`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/05-certificates
- Кратко: Базовая проверка сертификатов через openssl.
- Статус: Не начато

### Трассировка системных вызовов

- Идентификатор: `labs/linux-troubleshooting/06-advanced-tracing`
- Путь: `labs/linux-troubleshooting/06-advanced-tracing`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/06-advanced-tracing
- Кратко: Смотреть, что делает проблемный процесс, через strace.
- Статус: Не начато

### Анализ сетевого трафика

- Идентификатор: `labs/linux-troubleshooting/07-network-traffic`
- Путь: `labs/linux-troubleshooting/07-network-traffic`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/07-network-traffic
- Кратко: Снимать и читать пакеты через tcpdump.
- Статус: Не начато

### Аудит и действия пользователей

- Идентификатор: `labs/linux-troubleshooting/08-audit-users`
- Путь: `labs/linux-troubleshooting/08-audit-users`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/08-audit-users
- Кратко: Смотреть доступ к файлам и входы пользователей.
- Статус: Не начато

### Настройка ядра и лимиты

- Идентификатор: `labs/linux-troubleshooting/09-kernel-tuning`
- Путь: `labs/linux-troubleshooting/09-kernel-tuning`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/09-kernel-tuning
- Кратко: Параметры sysctl и лимиты ядра.
- Статус: Не начато

### DNS: сеть есть, а имя не находится

- Идентификатор: `labs/linux-troubleshooting/10-dns`
- Путь: `labs/linux-troubleshooting/10-dns`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/10-dns
- Кратко: Проверить DNS, /etc/hosts, nsswitch и resolvectl.
- Статус: Не начато

### OOM-killer и нехватка памяти

- Идентификатор: `labs/linux-troubleshooting/11-oom-memory`
- Путь: `labs/linux-troubleshooting/11-oom-memory`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/11-oom-memory
- Кратко: Разобрать убийство процесса из-за нехватки памяти.
- Статус: Не начато

### Рассинхрон времени

- Идентификатор: `labs/linux-troubleshooting/12-time-sync`
- Путь: `labs/linux-troubleshooting/12-time-sync`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/12-time-sync
- Кратко: Почему сбитые часы ломают TLS и кластеры, и как это проверить.
- Статус: Не начато

### Точки монтирования

- Идентификатор: `labs/linux-troubleshooting/13-mounts`
- Путь: `labs/linux-troubleshooting/13-mounts`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/13-mounts
- Кратко: Случаи target is busy, только чтение и устаревший NFS.
- Статус: Не начато

### Слишком много открытых файлов

- Идентификатор: `labs/linux-troubleshooting/14-ulimits-fd`
- Путь: `labs/linux-troubleshooting/14-ulimits-fd`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-troubleshooting/14-ulimits-fd
- Кратко: Лимиты файловых дескрипторов: ulimit, prlimit и systemd.
- Статус: Не начато

## 2. Контейнеры

Тем в разделе: 34.

Сначала изоляция процессов без Docker, затем курс Docker.

- Служебные папки docker/docs, docker/legacy, docker/scripts и docker/templates отдельными темами не считаются.

### Подготовка стенда изоляции процессов

- Идентификатор: `labs/linux-process-isolation/00-setup`
- Путь: `labs/linux-process-isolation/00-setup`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/00-setup
- Кратко: Проверить хост и поставить зависимости перед курсом изоляции.
- Статус: Не начато

### chroot: первая изоляция файловой системы

- Идентификатор: `labs/linux-process-isolation/01-chroot`
- Путь: `labs/linux-process-isolation/01-chroot`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/01-chroot
- Кратко: Сменить корень файловой системы и увидеть, почему одной этой меры мало.
- Статус: Не начато

### namespaces: шесть видов изоляции ядра

- Идентификатор: `labs/linux-process-isolation/02-namespaces`
- Путь: `labs/linux-process-isolation/02-namespaces`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/02-namespaces
- Кратко: Изолировать процессы, сеть, точки монтирования и другие ресурсы.
- Статус: Не начато

### pivot_root: безопасная смена корня

- Идентификатор: `labs/linux-process-isolation/03-pivot-root`
- Путь: `labs/linux-process-isolation/03-pivot-root`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/03-pivot-root
- Кратко: Закрыть побег из chroot правильной сменой корня.
- Статус: Не начато

### cgroups v2 в контейнере

- Идентификатор: `labs/linux-process-isolation/04-cgroups-v2`
- Путь: `labs/linux-process-isolation/04-cgroups-v2`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/04-cgroups-v2
- Кратко: Лимиты CPU, памяти и числа процессов.
- Статус: Не начато

### capabilities: дробление прав root

- Идентификатор: `labs/linux-process-isolation/05-capabilities`
- Путь: `labs/linux-process-isolation/05-capabilities`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/05-capabilities
- Кратко: Выдать процессу только нужные привилегии.
- Статус: Не начато

### seccomp: фильтр системных вызовов

- Идентификатор: `labs/linux-process-isolation/06-seccomp`
- Путь: `labs/linux-process-isolation/06-seccomp`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/06-seccomp
- Кратко: Запретить процессу лишние системные вызовы.
- Статус: Не начато

### AppArmor: мандатный контроль доступа

- Идентификатор: `labs/linux-process-isolation/07-apparmor`
- Путь: `labs/linux-process-isolation/07-apparmor`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/07-apparmor
- Кратко: Ограничить программу профилем безопасности.
- Статус: Не начато

### OverlayFS: слои файловой системы

- Идентификатор: `labs/linux-process-isolation/08-overlayfs`
- Путь: `labs/linux-process-isolation/08-overlayfs`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/08-overlayfs
- Кратко: Понять слои, из которых собирается образ контейнера.
- Статус: Не начато

### Сеть контейнера: veth, bridge, NAT

- Идентификатор: `labs/linux-process-isolation/09-networking`
- Путь: `labs/linux-process-isolation/09-networking`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/09-networking
- Кратко: Связать изолированный процесс с сетью хоста.
- Статус: Не начато

### Сборка rootfs и systemd-nspawn

- Идентификатор: `labs/linux-process-isolation/10-rootfs-and-nspawn`
- Путь: `labs/linux-process-isolation/10-rootfs-and-nspawn`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/10-rootfs-and-nspawn
- Кратко: Собрать корневую файловую систему и запустить её штатным инструментом.
- Статус: Не начато

### Свой docker run на bash

- Идентификатор: `labs/linux-process-isolation/11-capstone`
- Путь: `labs/linux-process-isolation/11-capstone`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/11-capstone
- Кратко: Собрать простой запуск контейнера из уже изученных механизмов ядра.
- Статус: Не начато

### Контейнеры без root

- Идентификатор: `labs/linux-process-isolation/12-rootless`
- Путь: `labs/linux-process-isolation/12-rootless`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/12-rootless
- Кратко: User namespace и отображение UID.
- Статус: Не начато

### OCI и runc

- Идентификатор: `labs/linux-process-isolation/13-oci-runc`
- Путь: `labs/linux-process-isolation/13-oci-runc`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/13-oci-runc
- Кратко: Эталонный runtime, на котором работает Docker.
- Статус: Не начато

### eBPF и наблюдаемость изоляции

- Идентификатор: `labs/linux-process-isolation/14-ebpf`
- Путь: `labs/linux-process-isolation/14-ebpf`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/linux-process-isolation/14-ebpf
- Кратко: Смотреть изоляцию процессов через eBPF.
- Статус: Не начато

### Docker: обзор и установка

- Идентификатор: `labs/docker/00-overview`
- Путь: `labs/docker/00-overview`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/00-overview
- Кратко: Чем контейнер отличается от виртуальной машины и как подготовить Docker.
- Статус: Не начато

### Docker CLI и жизненный цикл контейнера

- Идентификатор: `labs/docker/01-basics-cli`
- Путь: `labs/docker/01-basics-cli`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/01-basics-cli
- Кратко: Запуск, остановка, логи и базовые команды docker.
- Статус: Не начато

### Образы и Dockerfile

- Идентификатор: `labs/docker/02-images-dockerfile`
- Путь: `labs/docker/02-images-dockerfile`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/02-images-dockerfile
- Кратко: Собрать образ: слои, кеш, ENTRYPOINT и CMD.
- Статус: Не начато

### Docker Compose

- Идентификатор: `labs/docker/03-compose`
- Путь: `labs/docker/03-compose`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/03-compose
- Кратко: Несколько контейнеров, сети, healthcheck и файлы окружения.
- Статус: Не начато

### Хранение данных Docker

- Идентификатор: `labs/docker/04-storage`
- Путь: `labs/docker/04-storage`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/04-storage
- Кратко: Volumes, bind mounts и tmpfs.
- Статус: Не начато

### Сеть Docker

- Идентификатор: `labs/docker/05-networking`
- Путь: `labs/docker/05-networking`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/05-networking
- Кратко: Bridge, DNS, публикация портов и изоляция сетей.
- Статус: Не начато

### Отладка Docker

- Идентификатор: `labs/docker/06-debug-troubleshooting`
- Путь: `labs/docker/06-debug-troubleshooting`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/06-debug-troubleshooting
- Кратко: Коды выхода, события и системный поиск причины сбоя.
- Статус: Не начато

### Безопасность Docker

- Идентификатор: `labs/docker/07-security`
- Путь: `labs/docker/07-security`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/07-security
- Кратко: Запуск не от root, только чтение, ограничение capabilities и секреты.
- Статус: Не начато

### Продвинутая сборка образов

- Идентификатор: `labs/docker/08-build-advanced`
- Путь: `labs/docker/08-build-advanced`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/08-build-advanced
- Кратко: Multi-stage, buildx и кеш сборки.
- Статус: Не начато

### Реестр и выпуск образов

- Идентификатор: `labs/docker/09-registry-release`
- Путь: `labs/docker/09-registry-release`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/09-registry-release
- Кратко: Теги, digest и неизменяемые релизы.
- Статус: Не начато

### Эксплуатация и наблюдаемость Docker

- Идентификатор: `labs/docker/10-operations-observability`
- Путь: `labs/docker/10-operations-observability`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/10-operations-observability
- Кратко: Лимиты ресурсов, ротация логов, метрики и алерты.
- Статус: Не начато

### Боевые схемы выкладки

- Идентификатор: `labs/docker/11-production-patterns`
- Путь: `labs/docker/11-production-patterns`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/11-production-patterns
- Кратко: Blue/green, откат и проверки перед выкладкой.
- Статус: Не начато

### Итоговые проекты Docker

- Идентификатор: `labs/docker/12-capstone-projects`
- Путь: `labs/docker/12-capstone-projects`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/12-capstone-projects
- Кратко: Собрать несколько контейнерных проектов по пройденному курсу.
- Статус: Не начато

### CI/CD для Docker-образов

- Идентификатор: `labs/docker/13-cicd-github-actions`
- Путь: `labs/docker/13-cicd-github-actions`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/13-cicd-github-actions
- Кратко: В README модуля: lint, сборка, проверка и публикация образа. В заголовке указаны GitLab CI/CD и Container Registry.
- Статус: Не начато

### Docker Init и Dev Containers

- Идентификатор: `labs/docker/14-docker-init-devcontainers`
- Путь: `labs/docker/14-docker-init-devcontainers`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/14-docker-init-devcontainers
- Кратко: Быстрый старт проекта и среда разработки в контейнере.
- Статус: Не начато

### Docker in Docker и Testcontainers

- Идентификатор: `labs/docker/15-dind-testcontainers`
- Путь: `labs/docker/15-dind-testcontainers`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/15-dind-testcontainers
- Кратко: Запуск Docker внутри Docker и тестовые контейнеры.
- Статус: Не начато

### Мост от Docker к Kubernetes

- Идентификатор: `labs/docker/16-docker-to-kubernetes`
- Путь: `labs/docker/16-docker-to-kubernetes`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/16-docker-to-kubernetes
- Кратко: Как образы и имена из Docker переходят в кластер.
- Статус: Не начато

### Мини-задачи Docker

- Идентификатор: `labs/docker/challenges`
- Путь: `labs/docker/challenges`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/challenges
- Кратко: Короткие практические задачи по сети, хранению и другим темам курса.
- Статус: Не начато

### Самопроверка Docker

- Идентификатор: `labs/docker/self-test`
- Путь: `labs/docker/self-test`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/docker/self-test
- Кратко: Вопросы для самопроверки после модулей курса.
- Статус: Не начато

## 3. Оркестрация

Тем в разделе: 34.

Курс Kubernetes и отдельная лабораторная Helm. В репозитории есть модули 01–25 и 28–30, папок 26 и 27 нет.

- Папки cluster-gke, cluster-kubespray, clusters, docs, scripts и common — стенд и справочники курса, не отдельные темы прогресса.

### Основы kubectl и навигация по кластеру

- Идентификатор: `labs/kubernetes/modules/01-kubectl-basics`
- Путь: `labs/kubernetes/modules/01-kubectl-basics`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/01-kubectl-basics
- Кратко: Первые команды kubectl и ориентация в кластере.
- Статус: Не начато

### Жизненный цикл Pod

- Идентификатор: `labs/kubernetes/modules/02-pods-lifecycle`
- Путь: `labs/kubernetes/modules/02-pods-lifecycle`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/02-pods-lifecycle
- Кратко: Init-контейнеры, проверки готовности и классы QoS.
- Статус: Не начато

### Контроллеры рабочих нагрузок

- Идентификатор: `labs/kubernetes/modules/03-workloads`
- Путь: `labs/kubernetes/modules/03-workloads`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/03-workloads
- Кратко: Deployment, Job, CronJob, DaemonSet и StatefulSet.
- Статус: Не начато

### Сеть в Kubernetes

- Идентификатор: `labs/kubernetes/modules/04-networking`
- Путь: `labs/kubernetes/modules/04-networking`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/04-networking
- Кратко: Service, DNS, Ingress и NetworkPolicy.
- Статус: Не начато

### Хранилище в Kubernetes

- Идентификатор: `labs/kubernetes/modules/05-storage`
- Путь: `labs/kubernetes/modules/05-storage`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/05-storage
- Кратко: Тома, PV, PVC и StatefulSet.
- Статус: Не начато

### Планирование подов

- Идентификатор: `labs/kubernetes/modules/06-scheduling`
- Путь: `labs/kubernetes/modules/06-scheduling`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/06-scheduling
- Кратко: nodeSelector, taints, affinity и квоты.
- Статус: Не начато

### Конфигурация и безопасность

- Идентификатор: `labs/kubernetes/modules/07-config-security`
- Путь: `labs/kubernetes/modules/07-config-security`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/07-config-security
- Кратко: ConfigMap, Secret, RBAC и securityContext.
- Статус: Не начато

### Наблюдаемость в Kubernetes

- Идентификатор: `labs/kubernetes/modules/08-observability`
- Путь: `labs/kubernetes/modules/08-observability`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/08-observability
- Кратко: События, состояния, логи и метрики.
- Статус: Не начато

### Helm и GitOps

- Идентификатор: `labs/kubernetes/modules/09-helm-gitops`
- Путь: `labs/kubernetes/modules/09-helm-gitops`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/09-helm-gitops
- Кратко: Установка приложений через Helm и Argo CD.
- Статус: Не начато

### Администрирование кластера kubeadm

- Идентификатор: `labs/kubernetes/modules/10-kubeadm-admin`
- Путь: `labs/kubernetes/modules/10-kubeadm-admin`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/10-kubeadm-admin
- Кратко: Базовое управление кластером, собранным через kubeadm.
- Статус: Не начато

### Автомасштабирование

- Идентификатор: `labs/kubernetes/modules/11-autoscaling`
- Путь: `labs/kubernetes/modules/11-autoscaling`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/11-autoscaling
- Кратко: HPA, VPA и Cluster Autoscaler.
- Статус: Не начато

### Управление ресурсами

- Идентификатор: `labs/kubernetes/modules/12-resource-management`
- Путь: `labs/kubernetes/modules/12-resource-management`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/12-resource-management
- Кратко: QoS, PriorityClass, вытеснение и limits.
- Статус: Не начато

### Отказоустойчивость

- Идентификатор: `labs/kubernetes/modules/13-resilience`
- Путь: `labs/kubernetes/modules/13-resilience`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/13-resilience
- Кратко: Разнесение подов, anti-affinity и PDB.
- Статус: Не начато

### Pod Security и Admission Control

- Идентификатор: `labs/kubernetes/modules/14-pod-security-admission`
- Путь: `labs/kubernetes/modules/14-pod-security-admission`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/14-pod-security-admission
- Кратко: Политики безопасности подов и проверка манифестов.
- Статус: Не начато

### NetworkPolicy с реальной изоляцией

- Идентификатор: `labs/kubernetes/modules/15-network-policy-enforced`
- Путь: `labs/kubernetes/modules/15-network-policy-enforced`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/15-network-policy-enforced
- Кратко: Микросегментация сети, которая действительно применяется.
- Статус: Не начато

### Секреты в Kubernetes

- Идентификатор: `labs/kubernetes/modules/16-secrets-management`
- Путь: `labs/kubernetes/modules/16-secrets-management`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/16-secrets-management
- Кратко: Шифрование, Sealed Secrets, External Secrets и Vault.
- Статус: Не начато

### Метрики и алертинг

- Идентификатор: `labs/kubernetes/modules/17-metrics-alerting`
- Путь: `labs/kubernetes/modules/17-metrics-alerting`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/17-metrics-alerting
- Кратко: Prometheus, Grafana и Alertmanager.
- Статус: Не начато

### Централизованные логи

- Идентификатор: `labs/kubernetes/modules/18-centralized-logging`
- Путь: `labs/kubernetes/modules/18-centralized-logging`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/18-centralized-logging
- Кратко: Loki, Promtail и запросы LogQL.
- Статус: Не начато

### CRD и операторы

- Идентификатор: `labs/kubernetes/modules/19-crd-operators`
- Путь: `labs/kubernetes/modules/19-crd-operators`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/19-crd-operators
- Кратко: Как расширяют API Kubernetes.
- Статус: Не начато

### Пакетные задачи

- Идентификатор: `labs/kubernetes/modules/20-batch-workflows`
- Путь: `labs/kubernetes/modules/20-batch-workflows`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/20-batch-workflows
- Кратко: Параллельные Job, Indexed Job и CronJob.
- Статус: Не начато

### Базы данных и stateful-системы

- Идентификатор: `labs/kubernetes/modules/21-stateful-systems`
- Путь: `labs/kubernetes/modules/21-stateful-systems`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/21-stateful-systems
- Кратко: Запуск базы в Kubernetes на примере CloudNativePG.
- Статус: Не начато

### Ingress и TLS

- Идентификатор: `labs/kubernetes/modules/22-ingress-tls`
- Путь: `labs/kubernetes/modules/22-ingress-tls`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/22-ingress-tls
- Кратко: Маршрутизация HTTP, HTTPS и cert-manager.
- Статус: Не начато

### Kubernetes Gateway API

- Идентификатор: `labs/kubernetes/modules/23-gateway-api`
- Путь: `labs/kubernetes/modules/23-gateway-api`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/23-gateway-api
- Кратко: Новый способ маршрутизации трафика вместо классического Ingress.
- Статус: Не начато

### Постепенная выкладка

- Идентификатор: `labs/kubernetes/modules/24-progressive-delivery`
- Путь: `labs/kubernetes/modules/24-progressive-delivery`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/24-progressive-delivery
- Кратко: Canary и Blue/Green через Argo Rollouts.
- Статус: Не начато

### GitOps на масштабе

- Идентификатор: `labs/kubernetes/modules/25-gitops-at-scale`
- Путь: `labs/kubernetes/modules/25-gitops-at-scale`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/25-gitops-at-scale
- Кратко: Kustomize, ApplicationSet и несколько окружений.
- Статус: Не начато

### Мультитенантность и стоимость

- Идентификатор: `labs/kubernetes/modules/28-cost-multitenancy`
- Путь: `labs/kubernetes/modules/28-cost-multitenancy`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/28-cost-multitenancy
- Кратко: HNC, vcluster и учёт стоимости. Папок модулей 26 и 27 в репозитории нет.
- Статус: Не начато

### Жизненный цикл пода, часть 2

- Идентификатор: `labs/kubernetes/modules/29-pod-lifecycle-v2`
- Путь: `labs/kubernetes/modules/29-pod-lifecycle-v2`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/29-pod-lifecycle-v2
- Кратко: Native sidecars, scheduling gates и изменение ресурсов на лету.
- Статус: Не начато

### Распределённый трейсинг

- Идентификатор: `labs/kubernetes/modules/30-tracing-otel`
- Путь: `labs/kubernetes/modules/30-tracing-otel`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/modules/30-tracing-otel
- Кратко: OpenTelemetry, Tempo и связь трасс с логами.
- Статус: Не начато

### Проект A: платформенный namespace

- Идентификатор: `labs/kubernetes/projects/project-a-platform-namespace`
- Путь: `labs/kubernetes/projects/project-a-platform-namespace`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-a-platform-namespace
- Кратко: Собрать базовый namespace платформы.
- Статус: Не начато

### Проект B: stateful-сервис

- Идентификатор: `labs/kubernetes/projects/project-b-stateful-service`
- Путь: `labs/kubernetes/projects/project-b-stateful-service`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-b-stateful-service
- Кратко: Развернуть stateful-сервис с базой, в README указан Redis.
- Статус: Не начато

### Проект: разбор инцидента в кластере

- Идентификатор: `labs/kubernetes/projects/project-c-broken-cluster-lab`
- Путь: `labs/kubernetes/projects/project-c-broken-cluster-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-c-broken-cluster-lab
- Кратко: Найти и устранить поломки. В README проект также назван Project F.
- Статус: Не начато

### Проект D: аудит готовности к проду

- Идентификатор: `labs/kubernetes/projects/project-d-production-readiness`
- Путь: `labs/kubernetes/projects/project-d-production-readiness`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-d-production-readiness
- Кратко: Проверить, готово ли приложение к боевой эксплуатации.
- Статус: Не начато

### Проект E: защищённая мультитенантная платформа

- Идентификатор: `labs/kubernetes/projects/project-e-secure-platform`
- Путь: `labs/kubernetes/projects/project-e-secure-platform`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/kubernetes/projects/project-e-secure-platform
- Кратко: Собрать платформу с разделением команд и защитой.
- Статус: Не начато

### Первая лабораторная Helm 3

- Идентификатор: `labs/helm/1.first-helm3-lab`
- Путь: `labs/helm/1.first-helm3-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/helm/1.first-helm3-lab
- Кратко: Поставить приложение в Kubernetes через Helm 3 и шаблоны, с участием Ansible.
- Статус: Не начато

## 4. Данные

Тем в разделе: 17.

Сначала основы SQL, затем администрирование PostgreSQL.

- Учебные базы для практики лежат в labs/test-databases и вынесены в раздел «Дополнительно».

### SQL: выборка данных

- Идентификатор: `labs/sql-basics/modules/01-basic-select`
- Путь: `labs/sql-basics/modules/01-basic-select`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/01-basic-select
- Кратко: SELECT, WHERE, ORDER BY и LIMIT на учебной базе Pagila.
- Статус: Не начато

### SQL: соединение таблиц

- Идентификатор: `labs/sql-basics/modules/02-joins`
- Путь: `labs/sql-basics/modules/02-joins`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/02-joins
- Кратко: INNER JOIN и LEFT JOIN.
- Статус: Не начато

### SQL: агрегация и группировка

- Идентификатор: `labs/sql-basics/modules/03-aggregations`
- Путь: `labs/sql-basics/modules/03-aggregations`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/03-aggregations
- Кратко: COUNT, SUM, AVG, GROUP BY и HAVING.
- Статус: Не начато

### SQL: изменение данных

- Идентификатор: `labs/sql-basics/modules/04-dml`
- Путь: `labs/sql-basics/modules/04-dml`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/04-dml
- Кратко: INSERT, UPDATE и DELETE.
- Статус: Не начато

### SQL: индексы и план запроса

- Идентификатор: `labs/sql-basics/modules/05-indexes`
- Путь: `labs/sql-basics/modules/05-indexes`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/05-indexes
- Кратко: Индексы, EXPLAIN и EXPLAIN ANALYZE.
- Статус: Не начато

### SQL: резервное копирование

- Идентификатор: `labs/sql-basics/modules/06-backups`
- Путь: `labs/sql-basics/modules/06-backups`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/06-backups
- Кратко: pg_dump и pg_restore.
- Статус: Не начато

### SQL: роли и права

- Идентификатор: `labs/sql-basics/modules/07-roles-and-permissions`
- Путь: `labs/sql-basics/modules/07-roles-and-permissions`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/07-roles-and-permissions
- Кратко: Кто что может читать и менять в базе.
- Статус: Не начато

### SQL: CTE и представления

- Идентификатор: `labs/sql-basics/modules/08-cte-and-views`
- Путь: `labs/sql-basics/modules/08-cte-and-views`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/sql-basics/modules/08-cte-and-views
- Кратко: Общие табличные выражения, обычные и материализованные представления.
- Статус: Не начато

### Установка и базовая настройка PostgreSQL

- Идентификатор: `labs/postgresql/modules/01-install-and-config`
- Путь: `labs/postgresql/modules/01-install-and-config`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/01-install-and-config
- Кратко: Поставить PostgreSQL, поправить конфиги и запустить службу.
- Статус: Не начато

### Пользователи, роли и права PostgreSQL

- Идентификатор: `labs/postgresql/modules/02-users-roles`
- Путь: `labs/postgresql/modules/02-users-roles`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/02-users-roles
- Кратко: Создать роли и выдать права GRANT/REVOKE.
- Статус: Не начато

### Резервное копирование PostgreSQL

- Идентификатор: `labs/postgresql/modules/03-backup-restore`
- Путь: `labs/postgresql/modules/03-backup-restore`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/03-backup-restore
- Кратко: Снять копию базы и восстановить её.
- Статус: Не начато

### Обслуживание базы и MVCC

- Идентификатор: `labs/postgresql/modules/04-maintenance`
- Путь: `labs/postgresql/modules/04-maintenance`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/04-maintenance
- Кратко: VACUUM, ANALYZE и наблюдение за активностью.
- Статус: Не начато

### Тюнинг производительности PostgreSQL

- Идентификатор: `labs/postgresql/modules/05-advanced-tuning`
- Путь: `labs/postgresql/modules/05-advanced-tuning`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/05-advanced-tuning
- Кратко: Настройка postgresql.conf и нагрузка через pgbench.
- Статус: Не начато

### Пул соединений

- Идентификатор: `labs/postgresql/modules/06-connection-pooling`
- Путь: `labs/postgresql/modules/06-connection-pooling`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/06-connection-pooling
- Кратко: PgBouncer и зачем ограничивать число подключений.
- Статус: Не начато

### Потоковая репликация

- Идентификатор: `labs/postgresql/modules/07-streaming-replication`
- Путь: `labs/postgresql/modules/07-streaming-replication`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/07-streaming-replication
- Кратко: Основной сервер и реплика, журнал WAL.
- Статус: Не начато

### Высокая доступность PostgreSQL

- Идентификатор: `labs/postgresql/modules/08-high-availability`
- Путь: `labs/postgresql/modules/08-high-availability`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/08-high-availability
- Кратко: Автоматическое переключение через Patroni.
- Статус: Не начато

### Мониторинг PostgreSQL

- Идентификатор: `labs/postgresql/modules/09-monitoring-alerting`
- Путь: `labs/postgresql/modules/09-monitoring-alerting`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/postgresql/modules/09-monitoring-alerting
- Кратко: Метрики postgres_exporter и связка с Prometheus/Grafana.
- Статус: Не начато

## 5. Интеграции

Тем в разделе: 8.

Курс работы с API: HTTP, JSON, Postman, доступы и разбор сбоев.

### HTTP и curl

- Идентификатор: `labs/api/modules/01-http-basics`
- Путь: `labs/api/modules/01-http-basics`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/01-http-basics
- Кратко: Запрос, ответ, методы, коды статуса и заголовки.
- Статус: Не начато

### JSON и jq

- Идентификатор: `labs/api/modules/02-json-jq`
- Путь: `labs/api/modules/02-json-jq`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/02-json-jq
- Кратко: Читать, писать и проверять JSON, доставать поля через jq.
- Статус: Не начато

### REST API и техническая документация

- Идентификатор: `labs/api/modules/03-rest-api-docs`
- Путь: `labs/api/modules/03-rest-api-docs`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/03-rest-api-docs
- Кратко: CRUD, пагинация и чтение OpenAPI.
- Статус: Не начато

### Postman

- Идентификатор: `labs/api/modules/04-postman`
- Путь: `labs/api/modules/04-postman`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/04-postman
- Кратко: Коллекции, переменные, окружения и автотесты.
- Статус: Не начато

### Аутентификация API

- Идентификатор: `labs/api/modules/05-auth`
- Путь: `labs/api/modules/05-auth`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/05-auth
- Кратко: API key, Basic, Bearer/JWT и разница 401 и 403.
- Статус: Не начато

### Интеграции и разбор сбоев

- Идентификатор: `labs/api/modules/06-integrations-troubleshooting`
- Путь: `labs/api/modules/06-integrations-troubleshooting`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/06-integrations-troubleshooting
- Кратко: Вебхуки, повторы, идемпотентность и учебные инциденты.
- Статус: Не начато

### Итоговая работа: Jira Service Management

- Идентификатор: `labs/api/modules/07-jira-capstone`
- Путь: `labs/api/modules/07-jira-capstone`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/07-jira-capstone
- Кратко: Работа с настоящим облачным API Jira по документации.
- Статус: Не начато

### Сеть, TLS, ошибки 5xx и сложный HTTP

- Идентификатор: `labs/api/modules/08-network-tls-5xx`
- Путь: `labs/api/modules/08-network-tls-5xx`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/api/modules/08-network-tls-5xx
- Кратко: Сертификаты, 502/503/504, CORS и разбор вопросов собеседования.
- Статус: Не начато

## 6. Автоматизация

Тем в разделе: 49.

Ansible, затем Git, затем Bash. Нумерованные папки идут по номерам, а не по алфавиту.

- labs/bash/1.lab_bash_loops_conditions_solutions — решения к лабораторной, отдельной темой прогресса не считается.
- В labs/git нет общего README у групп, названия взяты из README вложенных лабораторных.

### Простой playbook: веб-сервер

- Идентификатор: `labs/ansible/1.easy-playbook`
- Путь: `labs/ansible/1.easy-playbook`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/1.easy-playbook
- Кратко: Первый сценарий Ansible: поставить простой веб-сервер.
- Статус: Не начато

### Многострочные строки в Ansible

- Идентификатор: `labs/ansible/2.multiline-string-handling`
- Путь: `labs/ansible/2.multiline-string-handling`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/2.multiline-string-handling
- Кратко: Как передавать многострочный текст в сценарии.
- Статус: Не начато

### Nginx с TLS через Ansible

- Идентификатор: `labs/ansible/3.ansible-lab-nginx-tls-with-questions`
- Путь: `labs/ansible/3.ansible-lab-nginx-tls-with-questions`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/3.ansible-lab-nginx-tls-with-questions
- Кратко: Настроить Nginx с TLS и ответить на вопросы лабораторной.
- Статус: Не начато

### Inventory в Ansible

- Идентификатор: `labs/ansible/4.ansible-inventory`
- Путь: `labs/ansible/4.ansible-inventory`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/4.ansible-inventory
- Кратко: Описать группы хостов и параметры подключения.
- Статус: Не начато

### Переменные и факты

- Идентификатор: `labs/ansible/5.ansible-vars-lab`
- Путь: `labs/ansible/5.ansible-vars-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/5.ansible-vars-lab
- Кратко: Переменные playbook и факты о целевой машине.
- Статус: Не начато

### Переменные в Ansible, часть 2

- Идентификатор: `labs/ansible/6.ansible-vars-lab-2`
- Путь: `labs/ansible/6.ansible-vars-lab-2`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/6.ansible-vars-lab-2
- Кратко: Продолжение работы с переменными.
- Статус: Не начато

### Отладка сценариев Ansible

- Идентификатор: `labs/ansible/7.ansible-debug-lab`
- Путь: `labs/ansible/7.ansible-debug-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/7.ansible-debug-lab
- Кратко: Как искать ошибку в playbook.
- Статус: Не начато

### Отладка Ansible, часть 2

- Идентификатор: `labs/ansible/8.ansible-debug-lab-2`
- Путь: `labs/ansible/8.ansible-debug-lab-2`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/8.ansible-debug-lab-2
- Кратко: Теги, вывод изменений, проверка синтаксиса и соседние приёмы.
- Статус: Не начато

### Роли Ansible

- Идентификатор: `labs/ansible/9.ansible-roles-lab`
- Путь: `labs/ansible/9.ansible-roles-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/9.ansible-roles-lab
- Кратко: Разложить сценарий по ролям.
- Статус: Не начато

### Расширенные роли Ansible

- Идентификатор: `labs/ansible/10.ansible-advanced-roles-lab`
- Путь: `labs/ansible/10.ansible-advanced-roles-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/10.ansible-advanced-roles-lab
- Кратко: Более сложное устройство ролей.
- Статус: Не начато

### Сложные сценарии Ansible

- Идентификатор: `labs/ansible/11.ansible-complex-scenarios-lab`
- Путь: `labs/ansible/11.ansible-complex-scenarios-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/11.ansible-complex-scenarios-lab
- Кратко: Ошибки, фильтры, подстановки, циклы и Ansible Vault.
- Статус: Не начато

### Хосты, задачи и handlers

- Идентификатор: `labs/ansible/12.ansible-hosts-tasks-handlers-lab`
- Путь: `labs/ansible/12.ansible-hosts-tasks-handlers-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/12.ansible-hosts-tasks-handlers-lab
- Кратко: Управление хостами, задачами и обработчиками.
- Статус: Не начато

### Сборка Docker-образа из Dockerfile через Ansible

- Идентификатор: `labs/ansible/13.ansible-dockerfile-lab`
- Путь: `labs/ansible/13.ansible-dockerfile-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/13.ansible-dockerfile-lab
- Кратко: Собрать образ Nginx и отправить его в реестр.
- Статус: Не начато

### Несколько контейнеров через Compose и Ansible

- Идентификатор: `labs/ansible/14.ansible-docker-compose-lab`
- Путь: `labs/ansible/14.ansible-docker-compose-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/14.ansible-docker-compose-lab
- Кратко: Запустить несколько контейнеров и автоматизировать это Ansible.
- Статус: Не начато

### Docker Compose: тома, сеть и зависимости

- Идентификатор: `labs/ansible/15.ansible-docker-compose-lab-2`
- Путь: `labs/ansible/15.ansible-docker-compose-lab-2`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/15.ansible-docker-compose-lab-2
- Кратко: Многоконтейнерное приложение с томами, общей сетью и порядком запуска.
- Статус: Не начато

### Расширенный Docker Compose через Ansible

- Идентификатор: `labs/ansible/16.ansible-docker-compose-lab-3`
- Путь: `labs/ansible/16.ansible-docker-compose-lab-3`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/16.ansible-docker-compose-lab-3
- Кратко: Сети, секреты, переменные окружения и обновление без остановки.
- Статус: Не начато

### Проверка ролей через Molecule

- Идентификатор: `labs/ansible/17.ansible-molecule-lab1`
- Путь: `labs/ansible/17.ansible-molecule-lab1`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/17.ansible-molecule-lab1
- Кратко: В README заголовок «Лабораторная работа №14», тема папки — Molecule. Поставить Molecule и проверить роль.
- Статус: Не начато

### Статический анализ кода Ansible

- Идентификатор: `labs/ansible/18.ansible-static-analysis-lab`
- Путь: `labs/ansible/18.ansible-static-analysis-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/18.ansible-static-analysis-lab
- Кратко: Проверить playbook анализаторами до запуска.
- Статус: Не начато

### Проверка Ansible через Molecule

- Идентификатор: `labs/ansible/19.ansible-static-analysis-lab`
- Путь: `labs/ansible/19.ansible-static-analysis-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/19.ansible-static-analysis-lab
- Кратко: Верификаторы ролей с помощью Molecule.
- Статус: Не начато

### Комплексное задание Ansible и Molecule

- Идентификатор: `labs/ansible/20.ansible-comprehensive-assignment-lab`
- Путь: `labs/ansible/20.ansible-comprehensive-assignment-lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/ansible/20.ansible-comprehensive-assignment-lab
- Кратко: Повторить темы Ansible и Molecule в одном задании.
- Статус: Не начато

### Ветвление в Git

- Идентификатор: `labs/git/3.git_branching/1.git_branching_lab`
- Путь: `labs/git/3.git_branching/1.git_branching_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/1.git_branching_lab
- Кратко: Создавать ветки и переключаться между ними.
- Статус: Не начато

### Ветвление и слияние

- Идентификатор: `labs/git/3.git_branching/2.git_branching_and_merging_lab`
- Путь: `labs/git/3.git_branching/2.git_branching_and_merging_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/2.git_branching_and_merging_lab
- Кратко: Сливать ветки и смотреть результат.
- Статус: Не начато

### Управление ветками

- Идентификатор: `labs/git/3.git_branching/3.git_branch_management_lab`
- Путь: `labs/git/3.git_branching/3.git_branch_management_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/3.git_branch_management_lab
- Кратко: Переименовывать, удалять и упорядочивать ветки.
- Статус: Не начато

### Рабочие процессы с ветками

- Идентификатор: `labs/git/3.git_branching/4.git_branching_workflows_lab`
- Путь: `labs/git/3.git_branching/4.git_branching_workflows_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/4.git_branching_workflows_lab
- Кратко: Типовые схемы работы с ветками.
- Статус: Не начато

### Удалённые ветки

- Идентификатор: `labs/git/3.git_branching/5.git_remote_branches_lab`
- Путь: `labs/git/3.git_branching/5.git_remote_branches_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/5.git_remote_branches_lab
- Кратко: Забирать и отправлять ветки на удалённый репозиторий.
- Статус: Не начато

### Перебазирование в Git

- Идентификатор: `labs/git/3.git_branching/6.git_rebase_lab`
- Путь: `labs/git/3.git_branching/6.git_rebase_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/3.git_branching/6.git_rebase_lab
- Кратко: Переносить коммиты через rebase.
- Статус: Не начато

### Протоколы Git

- Идентификатор: `labs/git/4.git_on_the_server/1.git_protocols_lab`
- Путь: `labs/git/4.git_on_the_server/1.git_protocols_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/1.git_protocols_lab
- Кратко: Чем отличаются способы доступа к репозиторию.
- Статус: Не начато

### Установка Git на сервер

- Идентификатор: `labs/git/4.git_on_the_server/2.git_server_installation_lab`
- Путь: `labs/git/4.git_on_the_server/2.git_server_installation_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/2.git_server_installation_lab
- Кратко: Поставить Git на сервер.
- Статус: Не начато

### SSH-ключ для Git

- Идентификатор: `labs/git/4.git_on_the_server/3.git_ssh_key_generation_lab`
- Путь: `labs/git/4.git_on_the_server/3.git_ssh_key_generation_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/3.git_ssh_key_generation_lab
- Кратко: Создать открытый SSH-ключ.
- Статус: Не начато

### Настройка сервера Git

- Идентификатор: `labs/git/4.git_on_the_server/4.git_server_setup_lab`
- Путь: `labs/git/4.git_on_the_server/4.git_server_setup_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/4.git_server_setup_lab
- Кратко: Подготовить серверный репозиторий.
- Статус: Не начато

### Git-демон

- Идентификатор: `labs/git/4.git_on_the_server/5.git_daemon_lab`
- Путь: `labs/git/4.git_on_the_server/5.git_daemon_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/5.git_daemon_lab
- Кратко: Отдать репозиторий через git daemon.
- Статус: Не начато

### Умный HTTP в Git

- Идентификатор: `labs/git/4.git_on_the_server/6.git_smart_http_lab`
- Путь: `labs/git/4.git_on_the_server/6.git_smart_http_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/6.git_smart_http_lab
- Кратко: Настроить доступ к репозиторию по HTTP.
- Статус: Не начато

### GitWeb

- Идентификатор: `labs/git/4.git_on_the_server/7.git_web_lab`
- Путь: `labs/git/4.git_on_the_server/7.git_web_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/7.git_web_lab
- Кратко: Открыть просмотр репозиториев в браузере.
- Статус: Не начато

### Установка GitLab

- Идентификатор: `labs/git/4.git_on_the_server/8.gitlab_lab`
- Путь: `labs/git/4.git_on_the_server/8.gitlab_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/4.git_on_the_server/8.gitlab_lab
- Кратко: Поставить и настроить GitLab.
- Статус: Не начато

### Выбор ревизии

- Идентификатор: `labs/git/7.git_tools/1.git_revision_selection`
- Путь: `labs/git/7.git_tools/1.git_revision_selection`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/1.git_revision_selection
- Кратко: Находить нужный коммит и диапазон изменений.
- Статус: Не начато

### Интерактивное индексирование

- Идентификатор: `labs/git/7.git_tools/2.git_interactive_staging`
- Путь: `labs/git/7.git_tools/2.git_interactive_staging`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/2.git_interactive_staging
- Кратко: Добавлять в коммит не весь файл, а выбранные куски.
- Статус: Не начато

### Stash и clean

- Идентификатор: `labs/git/7.git_tools/3.git_stash_and_clean_lab`
- Путь: `labs/git/7.git_tools/3.git_stash_and_clean_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/3.git_stash_and_clean_lab
- Кратко: Спрятать незакоммиченные правки и очистить рабочую копию.
- Статус: Не начато

### Подпись в Git

- Идентификатор: `labs/git/7.git_tools/4.git_signing_lab`
- Путь: `labs/git/7.git_tools/4.git_signing_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/4.git_signing_lab
- Кратко: Подписывать коммиты и теги.
- Статус: Не начато

### Поиск в Git

- Идентификатор: `labs/git/7.git_tools/5.git_searching`
- Путь: `labs/git/7.git_tools/5.git_searching`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/5.git_searching
- Кратко: Искать текст и изменения в истории.
- Статус: Не начато

### Переписывание истории

- Идентификатор: `labs/git/7.git_tools/6.git_interactive_indexing`
- Путь: `labs/git/7.git_tools/6.git_interactive_indexing`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/6.git_interactive_indexing
- Кратко: В README тема названа Rewriting History: менять уже сделанные коммиты.
- Статус: Не начато

### Команда reset

- Идентификатор: `labs/git/7.git_tools/7.git_reset_lab`
- Путь: `labs/git/7.git_tools/7.git_reset_lab`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/7.git_reset_lab
- Кратко: Откатить коммиты и понять разницу режимов reset.
- Статус: Не начато

### Продвинутое слияние

- Идентификатор: `labs/git/7.git_tools/8.git_advanced-merging`
- Путь: `labs/git/7.git_tools/8.git_advanced-merging`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/8.git_advanced-merging
- Кратко: Сложные случаи merge и разрешение конфликтов.
- Статус: Не начато

### Повторное разрешение конфликтов

- Идентификатор: `labs/git/7.git_tools/9.git_rerere`
- Путь: `labs/git/7.git_tools/9.git_rerere`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/9.git_rerere
- Кратко: Git rerere запоминает, как конфликт уже решали.
- Статус: Не начато

### Поиск ошибки через Git

- Идентификатор: `labs/git/7.git_tools/10.git_debugging_with_git`
- Путь: `labs/git/7.git_tools/10.git_debugging_with_git`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/10.git_debugging_with_git
- Кратко: Найти коммит, который сломал поведение.
- Статус: Не начато

### Подмодули Git

- Идентификатор: `labs/git/7.git_tools/11.git_submodules`
- Путь: `labs/git/7.git_tools/11.git_submodules`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/11.git_submodules
- Кратко: Подключить чужой репозиторий внутрь своего.
- Статус: Не начато

### Пакеты Git

- Идентификатор: `labs/git/7.git_tools/12.git_bundling`
- Путь: `labs/git/7.git_tools/12.git_bundling`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/12.git_bundling
- Кратко: Передать историю репозитория файлом bundle.
- Статус: Не начато

### Замена объектов Git

- Идентификатор: `labs/git/7.git_tools/13.git_replace`
- Путь: `labs/git/7.git_tools/13.git_replace`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/13.git_replace
- Кратко: Подменить объект в истории через replace.
- Статус: Не начато

### Хранение учётных данных Git

- Идентификатор: `labs/git/7.git_tools/14.git_credential_storage`
- Путь: `labs/git/7.git_tools/14.git_credential_storage`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/git/7.git_tools/14.git_credential_storage
- Кратко: Как Git запоминает логин и пароль или токен.
- Статус: Не начато

### Циклы и условия в Bash

- Идентификатор: `labs/bash/1.lab_bash_loops_conditions`
- Путь: `labs/bash/1.lab_bash_loops_conditions`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/bash/1.lab_bash_loops_conditions
- Кратко: Практика for, while, until, if и case. Рядом лежит папка решений, она не считается отдельной темой.
- Статус: Не начато

## 7. Контрольная точка

Тем в разделе: 14.

Учебный сборник Junior DevOps и итоговое тестовое FINAL-TEST.

- Файлы EVALUATION.md и GLOSSARY.md — справочники сборника, не отдельные темы.

### Подготовка стенда скрининга

- Идентификатор: `labs/devops-junior-screening/00-setup`
- Путь: `labs/devops-junior-screening/00-setup`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/00-setup
- Кратко: Подготовить учебный стенд перед сборником Junior DevOps.
- Статус: Не начато

### Базовый Linux для вакансии

- Идентификатор: `labs/devops-junior-screening/01-linux-baseline`
- Путь: `labs/devops-junior-screening/01-linux-baseline`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/01-linux-baseline
- Кратко: systemd, пользователи, SSH и sudo.
- Статус: Не начато

### Сеть и межсетевой экран

- Идентификатор: `labs/devops-junior-screening/02-networking-firewall`
- Путь: `labs/devops-junior-screening/02-networking-firewall`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/02-networking-firewall
- Кратко: Адреса, маршруты, NAT и firewall.
- Статус: Не начато

### Базовый Ansible

- Идентификатор: `labs/devops-junior-screening/03-ansible-baseline`
- Путь: `labs/devops-junior-screening/03-ansible-baseline`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/03-ansible-baseline
- Кратко: Playbook, роли, inventory и идемпотентность.
- Статус: Не начато

### Виртуализация и контейнеры

- Идентификатор: `labs/devops-junior-screening/04-virtualization`
- Путь: `labs/devops-junior-screening/04-virtualization`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/04-virtualization
- Кратко: KVM или Docker в рамках учебного сборника.
- Статус: Не начато

### Метрики: Prometheus и Grafana

- Идентификатор: `labs/devops-junior-screening/05-observability-metrics`
- Путь: `labs/devops-junior-screening/05-observability-metrics`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/05-observability-metrics
- Кратко: Собрать метрики узла и показать их на дашборде.
- Статус: Не начато

### Логи: Loki и Promtail

- Идентификатор: `labs/devops-junior-screening/06-observability-logs`
- Путь: `labs/devops-junior-screening/06-observability-logs`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/06-observability-logs
- Кратко: Собрать логи и смотреть их централизованно.
- Статус: Не начато

### Секреты и HashiCorp Vault

- Идентификатор: `labs/devops-junior-screening/07-secrets-vault`
- Путь: `labs/devops-junior-screening/07-secrets-vault`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/07-secrets-vault
- Кратко: Хранить секреты отдельно от кода и конфигов.
- Статус: Не начато

### Резервные копии restic

- Идентификатор: `labs/devops-junior-screening/08-backup-restic`
- Путь: `labs/devops-junior-screening/08-backup-restic`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/08-backup-restic
- Кратко: Сделать и проверить backup.
- Статус: Не начато

### Снимки ZFS

- Идентификатор: `labs/devops-junior-screening/09-zfs-snapshots`
- Путь: `labs/devops-junior-screening/09-zfs-snapshots`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/09-zfs-snapshots
- Кратко: Datasets, snapshots и send/recv.
- Статус: Не начато

### VPN WireGuard

- Идентификатор: `labs/devops-junior-screening/10-wireguard-vpn`
- Путь: `labs/devops-junior-screening/10-wireguard-vpn`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/10-wireguard-vpn
- Кратко: Поднять VPN в рамках учебного сборника.
- Статус: Не начато

### Рабочий процесс Git

- Идентификатор: `labs/devops-junior-screening/11-git-workflow`
- Путь: `labs/devops-junior-screening/11-git-workflow`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/11-git-workflow
- Кратко: Pull request, ревью и роли.
- Статус: Не начато

### Документация

- Идентификатор: `labs/devops-junior-screening/12-documentation`
- Путь: `labs/devops-junior-screening/12-documentation`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/12-documentation
- Кратко: Как описать стенд и принятые решения.
- Статус: Не начато

### FINAL-TEST: итоговое тестовое

- Идентификатор: `labs/devops-junior-screening/FINAL-TEST`
- Путь: `labs/devops-junior-screening/FINAL-TEST`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/devops-junior-screening/FINAL-TEST
- Кратко: Склеить темы сборника в исходное тестовое задание вакансии на 60–90 минут.
- Статус: Не начато

## Дополнительно

Эти материалы не входят в основную шкалу и не меняют процент. Статус у всех: Не начато.

Сюда вынесены материалы верхнего уровня репозитория ментора, которые не являются лабораторными `labs/`, вспомогательные тестовые базы, а также блоки старого роадмапа, для которых нет отдельного раздела у ментора.

CI/CD отдельно сюда не дублируется: в основной шкале уже есть `labs/docker/13-cicd-github-actions`. Подготовка к собеседованиям закрывается папками вопросов ментора из этого раздела.

### Capstone Aegis

- Идентификатор: `aegis-capstone`
- Путь: `aegis-capstone`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/aegis-capstone
- Кратко: Учебный проект платформы: в репозитории есть Terraform, Ansible, Packer и описание архитектуры.
- Статус: Не начато
- В основной прогресс: нет

### Вопросы к собеседованию по Ansible

- Идентификатор: `ansible-interview-questions`
- Путь: `ansible-interview-questions`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/ansible-interview-questions
- Кратко: Список вопросов и ответов для собеседования. Это не лабораторная.
- Статус: Не начато
- В основной прогресс: нет

### Вопросы к собеседованию по Kubernetes

- Идентификатор: `k8s-new/k8s-interviews`
- Путь: `k8s-new/k8s-interviews`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/k8s-new/k8s-interviews
- Кратко: Папка есть, внутри сейчас только пустой файл test.
- Статус: Не начато
- В основной прогресс: нет

### Теория Kubernetes

- Идентификатор: `k8s-new/k8s-theory`
- Путь: `k8s-new/k8s-theory`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/k8s-new/k8s-theory
- Кратко: Папка есть, внутри сейчас только пустой файл test.
- Статус: Не начато
- В основной прогресс: нет

### Подготовка к SKA

- Идентификатор: `way-to-SKA`
- Путь: `way-to-SKA`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/way-to-SKA
- Кратко: Заметки о курсах Containers Fundamentals, LFS158 и LFS151.
- Статус: Не начато
- В основной прогресс: нет

### Облачные материалы

- Идентификатор: `cloud`
- Путь: `cloud`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/cloud
- Кратко: Папка cloud/azure: гайды GUIDE.md, GUIDE2.md и материалы selfhosted.
- Статус: Не начато
- В основной прогресс: нет

### Подборка ссылок

- Идентификатор: `links`
- Путь: `links`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/links
- Кратко: Внешние ссылки, в том числе на документацию ZFS.
- Статус: Не начато
- В основной прогресс: нет

### Пошаговый трек Bash

- Идентификатор: `bash_scripts`
- Путь: `bash_scripts`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/bash_scripts
- Кратко: Уровни level0–level7 и отдельные задания. Это не папка labs/bash.
- Статус: Не начато
- В основной прогресс: нет

### Демонстрации к курсу процессов

- Идентификатор: `process`
- Путь: `process`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/process
- Кратко: Вспомогательные примеры: daemon, sighup, nice, trap и zombie. Основные лабораторные процессов лежат в labs/linux-processes.
- Статус: Не начато
- В основной прогресс: нет

### Генератор логов

- Идентификатор: `generate-logs`
- Путь: `generate-logs`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/generate-logs
- Кратко: Скрипт generate_logs.py для учебных логов.
- Статус: Не начато
- В основной прогресс: нет

### Вспомогательные скрипты администрирования

- Идентификатор: `la`
- Путь: `la`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/la
- Кратко: Файлы про CPU и swap: lacpu.py-p16-d600, laswap.py, laswapcl.py.
- Статус: Не начато
- В основной прогресс: нет

### Материалы DevSecOps

- Идентификатор: `dev-sec-ops`
- Путь: `dev-sec-ops`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/dev-sec-ops
- Кратко: Учебные заметки курса: план среды, Jenkins, настройка с ИИ и обзор.
- Статус: Не начато
- В основной прогресс: нет

### Итоговое проверочное задание

- Идентификатор: `final-assignment`
- Путь: `final-assignment`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/final-assignment
- Кратко: Собрать отказоустойчивую учебную инфраструктуру: диски, память, сеть и изоляция.
- Статус: Не начато
- В основной прогресс: нет

### Тестовые базы данных

- Идентификатор: `labs/test-databases`
- Путь: `labs/test-databases`
- Ссылка: https://github.com/dedanimalfarm/lern/tree/main/labs/test-databases
- Кратко: Скрипты загрузки учебных баз demo, Pagila и Northwind. Это вспомогательные данные, не лабораторная.
- Статус: Не начато
- В основной прогресс: нет

### Nginx и мониторинг

- Идентификатор: `previous/nginx-and-monitoring`
- Путь: `нет отдельной папки в репозитории ментора`
- Ссылка: отдельной папки в репозитории ментора нет
- Кратко: Блок старого роадмапа Максима. Отдельного такого раздела в репозитории ментора нет. Похожие темы встречаются внутри Ansible, Docker, Kubernetes и скрининга, но это другие лабораторные.
- Статус: Не начато
- В основной прогресс: нет

### Локальные ИИ

- Идентификатор: `previous/local-ai`
- Путь: `нет отдельной папки в репозитории ментора`
- Ссылка: отдельной папки в репозитории ментора нет
- Кратко: Блок старого роадмапа Максима. В репозитории ментора отдельного раздела про локальные ИИ нет.
- Статус: Не начато
- В основной прогресс: нет

## Ранее сданные задания

Этот блок сохраняет прошлый результат и не меняет процент основной шкалы.

Раньше у Максима был роадмап «Путь в DevOps: роадмап Максима» из 9 блоков: Linux, Git, Docker, Nginx и мониторинг, Ansible, CI/CD, локальные ИИ, подготовка к собеседованиям, Kubernetes.

Подтверждена сдача только блока Linux. Остальные блоки старого роадмапа здесь не отмечены как сданные: подтверждённых сведений об этом нет.

### Старый блок Linux

- Идентификатор: `previous/linux-old-track`
- Путь: `старый роадмап, не путь репозитория ментора`
- Кратко: В роадмапе «Путь в DevOps: роадмап Максима» Linux отмечен как сданный 30 ноября 2026 по заданиям №0–№7, практикам и итоговому экзамену. Это задания другого формата, не разделы labs/linux-basics.
- Статус: Пройдено
- Пометка: Следы этой сдачи есть в progress/2026-11-30-linux-previous-track.md и в konspekty/ранее-linux/. На новые лабораторные ментора эта отметка не переносится.
- В основной прогресс: нет

Старый блок Linux не означает, что пройдены `labs/linux-basics/boot`, диски, сеть и другие новые разделы. Их статусы стоят отдельно в основной шкале.
