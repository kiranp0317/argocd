# ArgoCD GitOps POC

Two repos: `app-repo` (source + CI) and `gitops-repo` (manifests ArgoCD watches).

## What each requirement maps to
1. **Build & push image** — `app-repo/.github/workflows/build-push.yaml` builds on push to `main`, pushes to ACR, then commits the new tag into `gitops-repo/apps/myapp/overlays/dev`.
2. **Revision control in ArgoCD** — every image update is a git commit to `gitops-repo`. ArgoCD's "History and Rollback" view shows each synced commit; rollback = pick a prior commit.
3. **Secret management** — Sealed Secrets. Secrets are encrypted client-side with `kubeseal` and committed safely; only the in-cluster controller can decrypt.
4. **Dev/Prod** — `overlays/dev` and `overlays/prod`, each a separate ArgoCD `Application` targeting its own OpenShift project. Dev auto-syncs; prod is manual-sync (deliberate promotion).
5. **Health checks** — `readinessProbe`/`livenessProbe` in the base Deployment; ArgoCD reflects pod health automatically.

## One-time setup
```bash
# 1. Create two GitHub repos and push these folders to each
# 2. In app-repo, add GitHub Actions secrets:
#    ACR_LOGIN_SERVER, ACR_USERNAME, ACR_PASSWORD, GITOPS_PAT (PAT with repo write on gitops-repo)
# 3. Install Sealed Secrets controller on the cluster, generate real secret-sealed.yaml files (see comments in those files)
# 4. In OpenShift, apply the ArgoCD Applications:
oc apply -f gitops-repo/argocd-apps/myapp-dev.yaml
oc apply -f gitops-repo/argocd-apps/myapp-prod.yaml
# 5. Push to app-repo main -> Actions builds image -> commits to gitops-repo -> ArgoCD syncs dev automatically
# 6. Promote to prod: copy the tested image tag into overlays/prod/kustomization.yaml, commit, then click Sync in ArgoCD UI
```

Replace `YOUR_ORG` and `myregistry.azurecr.io` placeholders before use.
