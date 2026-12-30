migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users')

    // Listagem e visualização de usuários: admin vê todos; demais usuários veem apenas o próprio registro
    users.listRule = "@request.auth.role = 'admin' || id = @request.auth.id"
    users.viewRule = "@request.auth.role = 'admin' || id = @request.auth.id"

    app.save(users)
  },
  (app) => {
    try {
      const users = app.findCollectionByNameOrId('users')
      users.listRule = "@request.auth.id != ''"
      users.viewRule = "@request.auth.id != ''"
      app.save(users)
    } catch (_) {}
  },
)
