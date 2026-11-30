# 2. Administración remota y automatización mediante scripts

## Administración remota

La administración remota permite gestionar otro equipo desde nuestro ordenador. PowerShell Remoting utiliza **WinRM** (Windows Remote Management) para enviar comandos y recibir resultados a través de la red.

Una sesión remota mantiene una conexión con otro equipo. `New-PSSession` crea una sesión, `Enter-PSSession` permite trabajar dentro de ella y `Exit-PSSession` vuelve a la consola local. `Invoke-Command` ejecuta un bloque de comandos en el equipo remoto.

```powershell
$sesion = New-PSSession -ComputerName EQUIPO01
Enter-PSSession -ComputerName EQUIPO01
Invoke-Command -ComputerName EQUIPO01 -ScriptBlock { Get-Service }
Exit-PSSession
Remove-PSSession -Session $sesion
```

Estos ejemplos requieren que el equipo remoto tenga la administración remota correctamente configurada y que el usuario disponga de permisos. En esta práctica no se configura WinRM ni se inicia una conexión real.

::: info Información
WinRM es el servicio de Windows que permite la administración y la comunicación remota de equipos.
:::

## Scripts de PowerShell

Un script es un archivo de texto que reúne comandos para ejecutar una tarea. Los scripts de PowerShell utilizan la extensión `.ps1`. Se pueden crear con un editor de texto y ejecutar desde PowerShell indicando la ruta:

```powershell
notepad ./resumen-equipo.ps1
./resumen-equipo.ps1
```

Este ejemplo muestra la fecha, el nombre del equipo y algunos procesos en ejecución:

```powershell
# resumen-equipo.ps1
$fecha = Get-Date
$equipo = $env:COMPUTERNAME
$procesos = Get-Process

Write-Output "Fecha: $fecha"
Write-Output "Equipo: $equipo"
Write-Output "Primeros procesos en ejecución:"
$procesos | Select-Object -First 5 ProcessName, Id
```

`Get-Date` obtiene la fecha y hora. `$env:COMPUTERNAME` consulta el nombre del equipo. `Get-Process` obtiene los procesos, y `Select-Object` limita la salida a cinco para que sea breve.

## Política de ejecución

La política de ejecución de PowerShell controla en qué condiciones se pueden iniciar scripts. Se puede consultar así:

```powershell
Get-ExecutionPolicy
```

Una política restrictiva ayuda a evitar que se ejecuten scripts por accidente, aunque no sustituye a un antivirus.

::: warning Atención
Ten cuidado al ejecutar scripts descargados de Internet. Revisa su contenido y su origen antes de usarlos. Esta práctica no cambia la política de ejecución del equipo.
:::

## Ventajas de automatizar

Los scripts ayudan a repetir tareas con menos pasos, reducen errores y permiten aplicar las mismas instrucciones en varios equipos. Es importante probarlos y revisar los permisos antes de usarlos.

![Captura real de un ejemplo de script y comandos de administración remota en PowerShell](/capturas/scripts-powershell.png)
