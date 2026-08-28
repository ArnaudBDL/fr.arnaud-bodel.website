# 01 - App Access

This document describes how to access the Arnaud BODEL resume in different environments.

---

## Environments

| Environment | URL / Hostname                                                  | Ports     | Notes                         |
|-------------|-----------------------------------------------------------------|-----------|-------------------------------|
| Development | [http://arnaud-bodel.local](http://arnaud-bodel.local)          | 80        | Local development via Docker  |
| Stage       | [http://stage.arnaud-bodel.fr](http://stage.arnaud-bodel.fr)    | 80, 443   | Pre-production environment    |
| Production  | [https://www.arnaud-bodel.fr](https://www.arnaud-bodel.fr)      | 80, 443   | Live production environment   |

---

## Local DNS resolution

### Development environment

Make sure your `/etc/hosts` file points "arnaud-bodel.local" to "127.0.0.1".

```c
127.0.0.1   arnaud-bodel.local
127.0.0.1   arnaudbodel.local
```

### Stage / Production environment

Make sure your `/etc/hosts` file points "arnaud-bodel.fr" and "stage.arnaud-bodel.fr" to "127.0.0.1".

```c
127.0.0.1   arnaud-bodel.fr www.arnaud-bodel.fr
127.0.0.1   stage.arnaud-bodel.fr
```

---

## Credentials

### Stage environment credentials

- **user** : fr.arnaud-bodel
- **pass** : fr.arnaud-bodel.stage




<!-- 
---

## Quick Reference
| Command                   | Purpose                       |
|---------------------------|-------------------------------|
| `docker compose up -d`    | Start the environment         |
| `docker compose down`     | Stop and remove containers    |
| `docker compose logs -f`  | View live logs                | -->