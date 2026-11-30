# 1. Cmdlets principales de PowerShell

## ¿Qué es PowerShell?

PowerShell es un intérprete de comandos de Microsoft y un lenguaje de automatización. Permite consultar información y administrar Windows mediante comandos. También se puede usar para escribir scripts.

## ¿Qué es un cmdlet?

Un cmdlet es un comando propio de PowerShell que realiza una tarea concreta. Sus nombres suelen seguir la estructura **Verbo-Sustantivo**, por ejemplo `Get-Process`: `Get` significa obtener y `Process` indica que trabaja con procesos.

Los cmdlets devuelven objetos que PowerShell puede mostrar o utilizar en otros comandos.

## Obtener información

`Get-Location` muestra la carpeta actual. La variable `$PSVersionTable` contiene datos de la versión de PowerShell y `Get-ComputerInfo` permite consultar información del equipo.

```powershell
$PSVersionTable
Get-ComputerInfo
Get-Location
```

## Buscar comandos y consultar ayuda

`Get-Command` busca los comandos disponibles. Se puede indicar un nombre o utilizar un patrón como `Get-*`.

`Get-Help` muestra la ayuda de un cmdlet. Por ejemplo, `Get-Help Get-Process` presenta su descripción y sus parámetros. Se puede añadir `-Examples` para ver ejemplos.

```powershell
Get-Command
Get-Command Get-Process
Get-Help Get-Process
Get-Help Get-Process -Examples
```

::: tip Consejo
Utiliza `Get-Help` para consultar la ayuda de cualquier cmdlet antes de usar una opción que no conozcas.
:::

## Gestionar procesos y servicios

`Get-Process` muestra los procesos que están en ejecución. Se puede filtrar por nombre, por ejemplo `Get-Process -Name powershell`.

`Get-Service` consulta los servicios de Windows y su estado. En esta práctica solo consultamos información; no iniciamos ni detenemos servicios.

```powershell
Get-Process
Get-Process -Name powershell
Get-Service
Get-Service -Name W32Time
```

## Trabajar con archivos y carpetas

`Get-ChildItem` muestra el contenido de una carpeta. `Set-Location` cambia la ubicación actual y `Get-Location` permite comprobarla.

`New-Item` crea un elemento, `Copy-Item` copia archivos y `Move-Item` mueve o cambia de nombre un elemento. Los siguientes ejemplos se documentan, pero no se han ejecutado sobre archivos personales.

```powershell
Get-ChildItem
Get-Location
Set-Location C:Windows
New-Item -ItemType Directory -Path C:TempPrueba
Copy-Item C:Temporigen.txt C:Tempcopia.txt
Move-Item C:Tempcopia.txt C:TempPruebacopia.txt
```

## Captura de comandos

La siguiente captura muestra algunos cmdlets ejecutados en PowerShell y resultados obtenidos en ese momento.

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 16px; align-items: center;">
  <div>
    <img src="/capturas/cmdlets-powershell.png" alt="Consola PowerShell con cmdlets y resultados" />
  </div>
  <div>
    <h3>Automatización con PowerShell</h3>
    <p>PowerShell permite consultar información de Windows y realizar tareas repetitivas mediante comandos y scripts.</p>
  </div>
</div>
