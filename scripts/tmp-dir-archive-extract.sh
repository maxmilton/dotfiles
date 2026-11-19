#!/bin/sh
sudo tar --acls --xattrs --skip-old-files -xpf /var/tmp/tmp-backup.tar -C /tmp
sudo rm /var/tmp/tmp-backup.tar
