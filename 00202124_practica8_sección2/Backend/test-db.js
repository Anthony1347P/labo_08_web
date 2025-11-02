import { pool } from './database.js'

async function testConnection() {
  try {
    console.log('Probando conexion a PostgreSQL...\n')

    // Test 1: Conexion basica
    const timeResult = await pool.query('SELECT NOW()')
    console.log('Test 1: Conexion exitosa')
    console.log('   Hora del servidor:', timeResult.rows[0].now)

    // Test 2: Verificar si existe la tabla users
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'users'
      );
    `)
    
    if (tableCheck.rows[0].exists) {
      console.log('\nTest 2: Tabla "users" existe')

      // Test 3: Contar usuarios
      const countResult = await pool.query('SELECT COUNT(*) FROM users')
      console.log(`   Usuarios en la base de datos: ${countResult.rows[0].count}`)

      // Test 4: Mostrar usuarios (sin password)
      const usersResult = await pool.query('SELECT id, name, email FROM users LIMIT 5')
      console.log('\nTest 3: Primeros usuarios:')
      console.table(usersResult.rows)
    } else {
      console.log('\nTest 2: Tabla "users" NO existe')
      console.log('   Necesitas crear la tabla primero.')
    }

    console.log('\nTodas las pruebas completadas exitosamente!')
    process.exit(0)
  } catch (error) {
    console.error('\nError en las pruebas:', error.message)
    console.error('   Detalles:', error)
    process.exit(1)
  }
}

testConnection()