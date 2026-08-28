# 06 - C.I. / C.D.

---

## `dev` environment

1. Aller sur la branche `dev`

    ```sh
    git checkout dev
    ```

2. Evolution du code
    
    Modifier les scripts, le code, le Docker, etc.

3. Commit les changements

    ```sh
    git add .
    git commit -m "commit message"
    git push origin dev
    ```

4. Aller sur la branche `stage` et merger `dev`

    ```sh
    git checkout stage
    git merge dev
    git push origin stage # declenche le workflow 'deploy stage'
    ```

5. Tester l'application sur le remote
    aller sur le domaine stage.power365.fr

    si stage est validé, faire :

6. Aller sur la branche `main` et merger `stage`

    ```sh
    git checkout main
    git merge stage 
    git push origin main
    ```

7. Créer un tag

    Vérifier la liste des tags

    ```sh
    git tag
    ```

    ```sh
    git tag -a v1.0.0 -m "Déploiement main"
    git push origin v1.0.0
    ```
    déclenche le workflow "deploy main"





















## utils

### Monitoring

Monitoring du réseau Proxy
```sh
docker logs -f reverse_proxy__nginx
```

Monitoring des conteneurs du projet
```sh
docker logs -f power365__stage__php
docker logs -f power365__stage__nginx
```


---

### Rebuild les conteneurs du projet `stage`

```sh
docker compose -f environments/stage/docker-compose.yml down
docker compose -f environments/stage/docker-compose.yml build --no-cache 
docker compose -f environments/stage/docker-compose.yml up

```


---

### Connecter le conteneur au proxy

```sh
docker network connect reverse_proxy__net power365__stage__nginx
```


---

### Tester et recharger le conteneur ngix du proxy

```sh
docker exec -it reverse_proxy__nginx nginx -t
docker exec -it reverse_proxy__nginx nginx -s reload
```
