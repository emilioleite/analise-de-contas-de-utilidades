migrate(
  (app) => {
    const faturas = app.findCollectionByNameOrId('faturas')

    // Atualização restrita ao dono da fatura ou a admin
    faturas.updateRule = "@request.auth.role = 'admin' || owner = @request.auth.id"

    app.save(faturas)
  },
  (app) => {
    try {
      const faturas = app.findCollectionByNameOrId('faturas')
      faturas.updateRule = "@request.auth.id != ''"
      app.save(faturas)
    } catch (_) {}
  },
)
