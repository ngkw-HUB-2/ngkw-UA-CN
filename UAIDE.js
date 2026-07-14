// ============================================================
// PowerShell IDE - JavaScript 版本 (Web)
// ============================================================

// 全局配置
const CONFIG = {
    bgColor: '#1e1e1e',
    fgColor: '#d4d4d4',
    lineFgColor: '#858585',
    selectBgColor: '#264f78',
    cursorColor: '#aeafad',
    statusBgColor: '#007acc',
    statusFgColor: '#ffffff',
    
    keywordColor: '#569cd6',
    cmdletColor: '#c586c0',
    aliasColor: '#dcdcaa',
    stringColor: '#ce9178',
    commentColor: '#6a9955',
    variableColor: '#9cdcfe',
    numberColor: '#b5cea8',
    operatorColor: '#d4d4d4',
    dotnetColor: '#4ec9b0',
    hashtableColor: '#4fc1ff',
    paramColor: '#9cdcfe',
    bracketColor: '#ffd700',
    funcNameColor: '#c792ea',
    errorColor: '#f44747',
    foundBgColor: '#613214'
};

// ============================================================
// PowerShell 数据
// ============================================================
const PS_KEYWORDS = [
    'if', 'else', 'elseif', 'switch', 'for', 'foreach', 'while', 'do',
    'until', 'break', 'continue', 'return', 'exit', 'throw', 'try',
    'catch', 'finally', 'trap', 'in', 'function', 'filter', 'workflow',
    'class', 'enum', 'interface', 'using', 'param', 'dynamicparam',
    'begin', 'process', 'end', 'data', 'inlineScript', 'parallel',
    'sequence', 'configuration', 'private', 'public', 'static', 'hidden'
];

const PS_CMDLETS = [
    'Get-ChildItem', 'Set-Location', 'Get-Content', 'Set-Content',
    'Add-Content', 'Clear-Content', 'Get-Process', 'Stop-Process',
    'Start-Process', 'Get-Service', 'Stop-Service', 'Start-Service',
    'Restart-Service', 'Suspend-Service', 'Resume-Service',
    'Get-Command', 'Get-Help', 'Update-Help', 'Save-Help', 'Get-Member',
    'Where-Object', 'Select-Object', 'Sort-Object', 'ForEach-Object',
    'Measure-Object', 'Group-Object', 'Compare-Object', 'Tee-Object',
    'Write-Host', 'Write-Output', 'Write-Error', 'Write-Warning',
    'Write-Verbose', 'Write-Debug', 'Write-Information', 'Write-Progress',
    'Read-Host', 'Get-Host', 'Out-Host', 'Out-File', 'Out-String',
    'Out-GridView', 'Out-Null', 'Out-Default', 'Out-Printer',
    'ConvertTo-Json', 'ConvertFrom-Json', 'ConvertTo-Csv', 'ConvertFrom-Csv',
    'ConvertTo-Html', 'ConvertTo-Xml', 'ConvertTo-SecureString',
    'ConvertFrom-SecureString', 'ConvertFrom-Base64', 'ConvertTo-Base64',
    'Import-Csv', 'Export-Csv', 'Import-Module', 'Remove-Module', 'Get-Module',
    'New-Object', 'Invoke-Command', 'Invoke-Expression', 'Invoke-WebRequest',
    'Invoke-RestMethod', 'Invoke-Item', 'Invoke-History',
    'Test-Connection', 'Test-Path', 'Test-WSMan', 'Test-NetConnection',
    'New-Item', 'Remove-Item', 'Copy-Item', 'Move-Item', 'Rename-Item',
    'Get-Item', 'Set-Item', 'Clear-Item',
    'Get-Date', 'Set-Date', 'Start-Sleep', 'Get-Random', 'New-Guid',
    'Select-String', 'Get-Variable', 'Set-Variable', 'Remove-Variable',
    'New-Variable', 'Get-Alias', 'Set-Alias', 'New-Alias', 'Remove-Alias',
    'Push-Location', 'Pop-Location', 'Get-Location',
    'Get-PSDrive', 'New-PSDrive', 'Remove-PSDrive',
    'Enter-PSSession', 'Exit-PSSession', 'New-PSSession', 'Remove-PSSession',
    'Get-PSSession', 'Connect-PSSession', 'Disconnect-PSSession',
    'Install-Module', 'Find-Module', 'Save-Module', 'Update-Module',
    'Publish-Module', 'Uninstall-Module', 'Get-PSRepository', 'Set-PSRepository',
    'Register-PSRepository', 'Unregister-PSRepository',
    'Get-ExecutionPolicy', 'Set-ExecutionPolicy', 'Get-PSCallStack',
    'Join-Path', 'Split-Path', 'Resolve-Path',
    'Get-FormatData', 'Export-FormatData', 'Update-FormatData',
    'Get-TypeData', 'Update-TypeData', 'Remove-TypeData',
    'Register-EngineEvent', 'Get-Event', 'Remove-Event', 'Wait-Event',
    'New-Event', 'Unregister-Event',
    'Add-Member', 'New-TimeSpan', 'Get-Credential',
    'Get-WmiObject', 'Invoke-WmiMethod', 'Register-WmiEvent',
    'Remove-WmiObject', 'Set-WmiInstance',
    'Get-CimInstance', 'New-CimInstance', 'Remove-CimInstance',
    'Set-CimInstance', 'Invoke-CimMethod', 'Get-CimClass',
    'Get-ComputerInfo', 'Restart-Computer', 'Stop-Computer',
    'Get-Clipboard', 'Set-Clipboard',
    'Get-FileHash', 'New-FileCatalog', 'Test-FileCatalog',
    'Export-ModuleMember', 'Import-LocalizedData',
    'New-PSSessionOption', 'New-PSTransportOption',
    'Enable-PSRemoting', 'Disable-PSRemoting',
    'Get-PSSessionConfiguration', 'Register-PSSessionConfiguration',
    'Enable-PSExperimentalFeature', 'Disable-PSExperimentalFeature',
    'Get-PSExperimentalFeature',
    'Protect-CmsMessage', 'Unprotect-CmsMessage', 'Get-CmsMessage',
    'New-SelfSignedCertificate', 'Get-Certificate'
];

const PS_ALIASES = [
    'gci', 'ls', 'dir', 'sl', 'cd', 'chdir', 'gc', 'cat', 'type',
    'sc', 'clc', 'gps', 'ps', 'spps', 'kill', 'sasv', 'start',
    'gsv', 'spsv', 'gcm', 'gh', 'gm', '?', 'where', 'select', 'sort',
    '%', 'foreach', 'measure', 'group', 'compare', 'tee', 'write',
    'echo', 'ogv', 'iex', 'test', 'ni', 'rm', 'del', 'rmdir',
    'cp', 'copy', 'mv', 'move', 'ren', 'rni', 'date', 'sleep',
    'random', 'ss', 'gv', 'sv', 'rv', 'nv', 'gal', 'sal', 'nal',
    'pushd', 'popd', 'pwd', 'gl', 'gdr', 'ndr', 'rdr', 'ipmo', 'rmo', 'gmo', 'ise'
];

// 别名映射
const ALIAS_MAP = {
    'gci': 'Get-ChildItem', 'ls': 'Get-ChildItem', 'dir': 'Get-ChildItem',
    'sl': 'Set-Location', 'cd': 'Set-Location', 'chdir': 'Set-Location',
    'gc': 'Get-Content', 'cat': 'Get-Content', 'type': 'Get-Content',
    'sc': 'Set-Content', 'clc': 'Clear-Content',
    'gps': 'Get-Process', 'ps': 'Get-Process', 'spps': 'Stop-Process', 'kill': 'Stop-Process',
    'sasv': 'Start-Process', 'start': 'Start-Process',
    'gsv': 'Get-Service', 'spsv': 'Stop-Service',
    'gcm': 'Get-Command', 'gh': 'Get-Help', 'gm': 'Get-Member',
    '?': 'Where-Object', 'where': 'Where-Object',
    'select': 'Select-Object', 'sort': 'Sort-Object',
    '%': 'ForEach-Object', 'foreach': 'ForEach-Object',
    'measure': 'Measure-Object', 'group': 'Group-Object',
    'compare': 'Compare-Object', 'tee': 'Tee-Object',
    'write': 'Write-Output', 'echo': 'Write-Output',
    'ogv': 'Out-GridView', 'iex': 'Invoke-Expression',
    'test': 'Test-Connection',
    'ni': 'New-Item', 'rm': 'Remove-Item', 'del': 'Remove-Item', 'rmdir': 'Remove-Item',
    'cp': 'Copy-Item', 'copy': 'Copy-Item',
    'mv': 'Move-Item', 'move': 'Move-Item',
    'ren': 'Rename-Item', 'rni': 'Rename-Item',
    'date': 'Get-Date', 'sleep': 'Start-Sleep',
    'random': 'Get-Random', 'ss': 'Select-String',
    'gv': 'Get-Variable', 'sv': 'Set-Variable', 'rv': 'Remove-Variable', 'nv': 'New-Variable',
    'gal': 'Get-Alias', 'sal': 'Set-Alias', 'nal': 'New-Alias',
    'pushd': 'Push-Location', 'popd': 'Pop-Location',
    'pwd': 'Get-Location', 'gl': 'Get-Location',
    'gdr': 'Get-PSDrive', 'ndr': 'New-PSDrive', 'rdr': 'Remove-PSDrive',
    'ipmo': 'Import-Module', 'rmo': 'Remove-Module', 'gmo': 'Get-Module',
    'ise': 'powershell_ise'
};

// Cmdlet 文档
const CMDLET_DOCS = {
    'Get-ChildItem': '📖 Get-ChildItem\n列出目录内容 | 别名: gci, ls, dir\n例: Get-ChildItem C:\\Windows -Recurse',
    'Set-Location': '📖 Set-Location\n切换当前工作目录 | 别名: sl, cd\n例: Set-Location C:\\Projects',
    'Get-Content': '📖 Get-Content\n读取文件内容 | 别名: gc, cat\n例: Get-Content .\\log.txt -Tail 20',
    'Set-Content': '📖 Set-Content\n写入内容到文件(覆盖)\n例: \'hello\' | Set-Content out.txt',
    'Add-Content': '📖 Add-Content\n追加内容到文件\n例: \'new line\' | Add-Content log.txt',
    'Get-Process': '📖 Get-Process\n获取运行中的进程 | 别名: gps, ps\n例: Get-Process -Name notepad',
    'Stop-Process': '📖 Stop-Process\n终止进程 | 别名: spps, kill\n例: Stop-Process -Name notepad -Force',
    'Start-Process': '📖 Start-Process\n启动新进程 | 别名: start\n例: Start-Process notepad.exe',
    'Get-Service': '📖 Get-Service\n获取服务状态\n例: Get-Service -Name W32Time',
    'Stop-Service': '📖 Stop-Service\n停止服务\n例: Stop-Service -Name W32Time',
    'Start-Service': '📖 Start-Service\n启动服务\n例: Start-Service -Name W32Time',
    'Restart-Service': '📖 Restart-Service\n重启服务',
    'Get-Command': '📖 Get-Command\n获取可用命令\n例: Get-Command Get-*',
    'Get-Help': '📖 Get-Help\n查看帮助文档\n例: Get-Help Get-ChildItem -Full',
    'Get-Member': '📖 Get-Member\n查看对象属性和方法\n例: \'hello\' | Get-Member',
    'Where-Object': '📖 Where-Object\n筛选对象 | 别名: ?, where\n例: ... | Where-Object {$_.CPU -gt 10}',
    'Select-Object': '📖 Select-Object\n选择属性/前N个\n例: ... | Select-Object -First 5 Name,CPU',
    'Sort-Object': '📖 Sort-Object\n排序\n例: ... | Sort-Object CPU -Descending',
    'ForEach-Object': '📖 ForEach-Object\n遍历执行\n例: 1..5 | ForEach-Object { $_ * 2 }',
    'Measure-Object': '📖 Measure-Object\n统计计算\n例: 1..100 | Measure-Object -Sum',
    'Group-Object': '📖 Group-Object\n分组统计',
    'Compare-Object': '📖 Compare-Object\n比较两组对象',
    'Tee-Object': '📖 Tee-Object\n分流输出到文件',
    'Write-Host': '📖 Write-Host\n输出到控制台(可设颜色)\n例: Write-Host \'Done\' -ForegroundColor Green',
    'Write-Output': '📖 Write-Output\n输出到管道 | 别名: write, echo',
    'Write-Error': '📖 Write-Error\n输出错误流',
    'Write-Warning': '📖 Write-Warning\n输出警告流',
    'Read-Host': '📖 Read-Host\n读取用户输入\n例: $name = Read-Host \'Enter name\'',
    'Out-File': '📖 Out-File\n输出到文件',
    'Out-Null': '📖 Out-Null\n丢弃输出',
    'Out-GridView': '📖 Out-GridView\n弹出图形化表格 | 别名: ogv',
    'ConvertTo-Json': '📖 ConvertTo-Json\n转为 JSON',
    'ConvertFrom-Json': '📖 ConvertFrom-Json\n解析 JSON',
    'Invoke-WebRequest': '📖 Invoke-WebRequest\n发送 HTTP 请求\n例: Invoke-WebRequest https://example.com',
    'Invoke-RestMethod': '📖 Invoke-RestMethod\n调用 REST API (自动解析响应)',
    'Test-Connection': '📖 Test-Connection\nPing 测试 | 别名: test',
    'Test-Path': '📖 Test-Path\n检查路径是否存在',
    'New-Item': '📖 New-Item\n创建文件或目录 | 别名: ni',
    'Remove-Item': '📖 Remove-Item\n删除文件或目录 | 别名: rm, del',
    'Copy-Item': '📖 Copy-Item\n复制文件或目录 | 别名: cp',
    'Move-Item': '📖 Move-Item\n移动文件 | 别名: mv',
    'Rename-Item': '📖 Rename-Item\n重命名 | 别名: ren',
    'Import-Module': '📖 Import-Module\n导入模块 | 别名: ipmo',
    'Remove-Module': '📖 Remove-Module\n移除模块 | 别名: rmo',
    'Get-Module': '📖 Get-Module\n列出已导入模块 | 别名: gmo',
    'Install-Module': '📖 Install-Module\n从 Gallery 安装模块\n例: Install-Module Pester -Force',
    'Find-Module': '📖 Find-Module\n搜索 Gallery 模块',
    'Get-Date': '📖 Get-Date\n获取/格式化日期时间\n例: Get-Date -Format \'yyyy-MM-dd HH:mm:ss\'',
    'Start-Sleep': '📖 Start-Sleep\n暂停执行 | 别名: sleep\n例: Start-Sleep -Seconds 5',
    'Get-Random': '📖 Get-Random\n生成随机数',
    'New-Guid': '📖 New-Guid\n生成 GUID',
    'Select-String': '📖 Select-String\n文本搜索(类似 grep) | 别名: ss\n例: Select-String -Path *.log -Pattern \'error\'',
    'New-Object': '📖 New-Object\n创建 .NET 对象\n例: New-Object System.Net.WebClient',
    'Invoke-Expression': '📖 Invoke-Expression\n执行字符串表达式 | 别名: iex\n⚠ 有安全风险，避免用于不可信输入',
    'Invoke-Item': '📖 Invoke-Item\n用默认程序打开文件',
    'Invoke-Command': '📖 Invoke-Command\n远程执行命令',
    'Get-FileHash': '📖 Get-FileHash\n计算文件哈希\n例: Get-FileHash setup.exe -Algorithm SHA256',
    'Get-Credential': '📖 Get-Credential\n获取凭据对话框',
    'Get-Location': '📖 Get-Location\n获取当前路径 | 别名: pwd, gl',
    'Push-Location': '📖 Push-Location\n压入位置栈 | 别名: pushd',
    'Pop-Location': '📖 Pop-Location\n弹出位置栈 | 别名: popd',
    'Join-Path': '📖 Join-Path\n拼接路径\n例: Join-Path C:\\Windows System32',
    'Split-Path': '📖 Split-Path\n提取路径的一部分',
    'Get-Variable': '📖 Get-Variable\n获取变量 | 别名: gv',
    'Set-Variable': '📖 Set-Variable\n设置变量 | 别名: sv',
    'Get-Alias': '📖 Get-Alias\n获取别名列表 | 别名: gal',
    'Set-Alias': '📖 Set-Alias\n设置别名 | 别名: sal',
    'New-Alias': '📖 New-Alias\n创建别名 | 别名: nal',
    'Get-ComputerInfo': '📖 Get-ComputerInfo\n获取计算机信息',
    'Restart-Computer': '📖 Restart-Computer\n重启计算机',
    'Stop-Computer': '📖 Stop-Computer\n关机',
    'Get-Clipboard': '📖 Get-Clipboard\n获取剪贴板内容',
    'Set-Clipboard': '📖 Set-Clipboard\n设置剪贴板',
    'Get-CimInstance': '📖 Get-CimInstance\n获取 CIM 实例',
    'Test-NetConnection': '📖 Test-NetConnection\n测试网络连接(含端口)',
    'New-TimeSpan': '📖 New-TimeSpan\n创建时间间隔',
    'Add-Member': '📖 Add-Member\n给对象添加属性/方法',
    'Enter-PSSession': '📖 Enter-PSSession\n进入交互式远程会话',
    'Exit-PSSession': '📖 Exit-PSSession\n退出远程会话',
    'New-PSSession': '📖 New-PSSession\n创建持久远程会话',
    'Get-ExecutionPolicy': '📖 Get-ExecutionPolicy\n获取执行策略',
    'Set-ExecutionPolicy': '📖 Set-ExecutionPolicy\n设置执行策略',
    'Get-PSCallStack': '📖 Get-PSCallStack\n获取调用栈'
};

// 关键字文档
const KEYWORD_DOCS = {
    'if': '🔑 if\n条件判断\n例: if ($x -gt 0) { \'positive\' }',
    'else': '🔑 else\nif 的 else 分支\n例: if (...) { ... } else { ... }',
    'elseif': '🔑 elseif\nif 的 elseif 分支',
    'switch': '🔑 switch\n多分支匹配\n例: switch ($x) { 1 { \'one\' } default { \'other\' } }',
    'for': '🔑 for\n计数循环\n例: for ($i=0; $i -lt 10; $i++) { $i }',
    'foreach': '🔑 foreach\n遍历循环\n例: foreach ($item in $list) { $item }',
    'while': '🔑 while\n条件循环\n例: while ($x -lt 10) { $x++ }',
    'do': '🔑 do\ndo-while / do-until 循环',
    'until': '🔑 until\ndo-until 条件',
    'break': '🔑 break\n跳出循环或 switch',
    'continue': '🔑 continue\n跳过本次循环',
    'return': '🔑 return\n退出函数并返回值',
    'exit': '🔑 exit\n退出脚本/会话',
    'throw': '🔑 throw\n抛出异常\n例: throw \'Parameter cannot be null\'',
    'try': '🔑 try\ntry-catch-finally 异常处理\n例: try { ... } catch { ... } finally { ... }',
    'catch': '🔑 catch\n捕获异常',
    'finally': '🔑 finally\n无论是否异常都执行',
    'function': '🔑 function\n定义函数\n例: function Get-Square($n) { return $n * $n }',
    'filter': '🔑 filter\n定义过滤器函数(逐项处理管道输入)',
    'class': '🔑 class\n定义类 (PS v5+)\n例: class Point { [int]$X; [int]$Y }',
    'enum': '🔑 enum\n定义枚举 (PS v5+)',
    'param': '🔑 param\n声明函数参数\n例: param([string]$Name, [int]$Age=0)',
    'using': '🔑 using\n导入命名空间\n例: using namespace System.Collections.Generic',
    'trap': '🔑 trap\n设置异常捕获',
    'in': '🔑 in\nforeach 中的迭代关键字'
};

// 操作符文档
const OPERATOR_DOCS = {
    '-eq': '⚡ -eq\n等于 (equal)\n例: $x -eq 5',
    '-ne': '⚡ -ne\n不等于 (not equal)\n例: $x -ne 5',
    '-gt': '⚡ -gt\n大于 (greater than)\n例: $x -gt 5',
    '-lt': '⚡ -lt\n小于 (less than)\n例: $x -lt 5',
    '-ge': '⚡ -ge\n大于等于\n例: $x -ge 5',
    '-le': '⚡ -le\n小于等于\n例: $x -le 5',
    '-like': '⚡ -like\n通配符匹配\n例: \'hello\' -like \'h*\'',
    '-notlike': '⚡ -notlike\n通配符不匹配',
    '-match': '⚡ -match\n正则匹配\n例: \'abc123\' -match \'\\\\d+\'',
    '-notmatch': '⚡ -notmatch\n正则不匹配',
    '-contains': '⚡ -contains\n集合包含\n例: @(1,2,3) -contains 2',
    '-notcontains': '⚡ -notcontains\n集合不包含',
    '-in': '⚡ -in\n在集合中\n例: 2 -in @(1,2,3)',
    '-notin': '⚡ -notin\n不在集合中',
    '-and': '⚡ -and\n逻辑与\n例: ($x -gt 0) -and ($x -lt 10)',
    '-or': '⚡ -or\n逻辑或\n例: ($x -eq 0) -or ($x -eq 1)',
    '-xor': '⚡ -xor\n逻辑异或',
    '-not': '⚡ -not\n逻辑非\n例: -not $flag',
    '-replace': '⚡ -replace\n正则替换\n例: \'abc123\' -replace \'\\\\d+\', \'X\'',
    '-split': '⚡ -split\n正则分割\n例: \'a,b,c\' -split \',\'',
    '-join': '⚡ -join\n连接数组\n例: @(\'a\',\'b\') -join \',\'',
    '-is': '⚡ -is\n类型判断\n例: $x -is [int]',
    '-isnot': '⚡ -isnot\n类型判断(非)',
    '-as': '⚡ -as\n类型转换(不抛异常)\n例: \'42\' -as [int]',
    '-f': '⚡ -f\n格式化字符串\n例: \'{0:N2}\' -f 3.14',
    '-band': '⚡ -band\n位与',
    '-bor': '⚡ -bor\n位或',
    '-bxor': '⚡ -bxor\n位异或',
    '-bnot': '⚡ -bnot\n位非',
    '-shl': '⚡ -shl\n左移\n例: 1 -shl 4 → 16',
    '-shr': '⚡ -shr\n右移\n例: 16 -shr 4 → 1'
};

// 内置变量文档
const BUILTIN_VARS = {
    '$_': '📌 $_\n当前管道对象',
    '$args': '📌 $args\n函数参数数组',
    '$null': '📌 $null\n空值',
    '$true': '📌 $true\n布尔真',
    '$false': '📌 $false\n布尔假',
    '$PID': '📌 $PID\n当前进程 ID',
    '$PSVersionTable': '📌 $PSVersionTable\nPowerShell 版本信息',
    '$PSScriptRoot': '📌 $PSScriptRoot\n脚本所在目录',
    '$PSCommandPath': '📌 $PSCommandPath\n脚本文件路径',
    '$Home': '📌 $Home\n用户主目录',
    '$Profile': '📌 $Profile\n当前用户 Profile 路径',
    '$MyInvocation': '📌 $MyInvocation\n当前命令的调用信息',
    '$Host': '📌 $Host\n宿主信息',
    '$Error': '📌 $Error\n错误对象',
    '$LastExitCode': '📌 $LastExitCode\n上一个原生程序的退出码',
    '$env': '📌 $env\n环境变量',
    '$input': '📌 $input\n管道输入对象',
    '$this': '📌 $this\n类方法中的当前对象'
};

// Cmdlet 参数
const CMDLET_PARAMS = {
    'Get-ChildItem': ['-Path', '-Filter', '-Recurse', '-Depth', '-Name', '-File', '-Directory', '-Force', '-Hidden', '-Include', '-Exclude'],
    'Set-Location': ['-Path', '-PassThru'],
    'Get-Content': ['-Path', '-TotalCount', '-Tail', '-Head', '-Encoding', '-Raw', '-Delimiter', '-ReadCount', '-Wait'],
    'Set-Content': ['-Path', '-Value', '-Encoding', '-Force', '-Confirm'],
    'Get-Process': ['-Name', '-Id', '-ComputerName', '-Module', '-FileVersionInfo', '-Force'],
    'Stop-Process': ['-Name', '-Id', '-Force', '-PassThru', '-Confirm'],
    'Start-Process': ['-FilePath', '-ArgumentList', '-WorkingDirectory', '-Verb', '-WindowStyle', '-PassThru', '-Wait', '-NoNewWindow'],
    'Get-Service': ['-Name', '-DisplayName', '-ComputerName', '-DependentServices', '-RequiredServices'],
    'Stop-Service': ['-Name', '-DisplayName', '-Force', '-PassThru', '-Confirm'],
    'Get-Command': ['-Name', '-CommandType', '-Module', '-ParameterName', '-All', '-ListImported', '-Syntax'],
    'Get-Help': ['-Name', '-Full', '-Detailed', '-Examples', '-Online', '-Parameter', '-Category'],
    'Where-Object': ['-FilterScript', '-Property', '-Value', '-EQ', '-NE', '-GT', '-LT', '-GE', '-LE', '-Like', '-NotLike', '-Match', '-NotMatch'],
    'Select-Object': ['-Property', '-First', '-Last', '-Skip', '-Unique', '-ExpandProperty', '-Index'],
    'Sort-Object': ['-Property', '-Descending', '-Unique', '-Stable'],
    'ForEach-Object': ['-Process', '-Begin', '-End', '-MemberName', '-ArgumentList'],
    'Measure-Object': ['-Property', '-Sum', '-Average', '-Maximum', '-Minimum', '-Count', '-Line', '-Word', '-Character'],
    'Write-Host': ['-Object', '-ForegroundColor', '-BackgroundColor', '-NoNewline', '-Separator'],
    'Read-Host': ['-Prompt', '-AsSecureString'],
    'Out-File': ['-FilePath', '-Encoding', '-Append', '-Force', '-NoClobber', '-Width'],
    'New-Item': ['-Path', '-Name', '-ItemType', '-Value', '-Force', '-Confirm'],
    'Remove-Item': ['-Path', '-Recurse', '-Force', '-Confirm', '-Include', '-Exclude'],
    'Copy-Item': ['-Path', '-Destination', '-Recurse', '-Force', '-Confirm', '-Container'],
    'Move-Item': ['-Path', '-Destination', '-Force', '-Confirm'],
    'Rename-Item': ['-Path', '-NewName', '-Force', '-Confirm', '-PassThru'],
    'Test-Path': ['-Path', '-PathType', '-IsValid', '-OlderThan', '-NewerThan'],
    'Invoke-WebRequest': ['-Uri', '-Method', '-Body', '-Headers', '-ContentType', '-OutFile', '-UseBasicParsing', '-Credential', '-TimeoutSec'],
    'Invoke-RestMethod': ['-Uri', '-Method', '-Body', '-Headers', '-ContentType', '-OutFile', '-Credential', '-TimeoutSec'],
    'Invoke-Command': ['-ComputerName', '-ScriptBlock', '-Credential', '-ArgumentList', '-AsJob', '-Session', '-ThrottleLimit'],
    'Test-Connection': ['-ComputerName', '-Count', '-Delay', '-BufferSize', '-Quiet', '-IPv4', '-IPv6'],
    'Import-Module': ['-Name', '-Force', '-Verbose', '-Prefix', '-DisableNameChecking', '-PassThru'],
    'ConvertTo-Json': ['-InputObject', '-Depth', '-Compress'],
    'ConvertFrom-Json': ['-InputObject', '-AsHashtable'],
    'Select-String': ['-Path', '-Pattern', '-SimpleMatch', '-CaseSensitive', '-Context', '-List', '-NotMatch', '-AllMatches'],
    'New-Object': ['-TypeName', '-ArgumentList', '-Property'],
    'Get-Date': ['-Format', '-Date', '-Year', '-Month', '-Day', '-Hour', '-Minute', '-Second', '-UFormat'],
    'Get-FileHash': ['-Path', '-Algorithm', '-InputStream'],
    'Get-Credential': ['-UserName', '-Message', '-Title'],
    'Join-Path': ['-Path', '-ChildPath', '-Resolve'],
    'Split-Path': ['-Path', '-Leaf', '-Parent', '-Extension', '-Resolve', '-Qualifier']
};

// 通用参数
const COMMON_PARAMS = [
    '-Name', '-Path', '-Force', '-Recurse', '-Filter', '-ComputerName',
    '-Verbose', '-Debug', '-ErrorAction', '-WarningAction', '-InformationAction',
    '-ErrorVariable', '-WarningVariable', '-OutVariable', '-OutBuffer',
    '-PipelineVariable', '-Confirm', '-WhatIf'
];

// ============================================================
// 国际化
// ============================================================
const I18N = {
    zh: {
        menuFile: '文件',
        menuNew: '新建\tCtrl+N',
        menuOpen: '打开\tCtrl+O',
        menuSave: '保存\tCtrl+S',
        menuSaveAs: '另存为\tCtrl+Shift+S',
        menuExit: '退出',
        menuEdit: '编辑',
        menuUndo: '撤销\tCtrl+Z',
        menuRedo: '重做\tCtrl+Y',
        menuCut: '剪切\tCtrl+X',
        menuCopy: '复制\tCtrl+C',
        menuPaste: '粘贴\tCtrl+V',
        menuSelectAll: '全选\tCtrl+A',
        menuFind: '查找\tCtrl+F',
        menuToggleComment: '注释/取消\tCtrl+/',
        menuRun: '运行',
        menuRunScript: '运行脚本\tF5',
        menuRunSelection: '运行选中\tF8',
        menuView: '视图',
        menuZoomIn: '放大字体\tCtrl+=',
        menuZoomOut: '缩小字体\tCtrl+-',
        menuZoomReset: '重置字体\tCtrl+0',
        menuLanguage: '语言',
        menuLangZh: '中文',
        menuLangEn: 'English',
        menuHelp: '帮助',
        menuAbout: '关于',
        shellLabel: ' Shell:',
        runBtn: ' ▶ 运行 F5',
        runSelBtn: ' ▶ 选中 F8',
        ready: '就绪',
        posFmt: '行 %d, 列 %d',
        findTitle: '查找',
        findLabel: '查找:',
        findBtn: '查找',
        findCountFmt: '找到 %d 处',
        saveConfirmTitle: '保存',
        saveConfirmMsg: '文件已修改，是否保存？',
        openFailed: '打开失败',
        saveFailed: '保存失败',
        error: '错误',
        runFailed: '运行失败',
        aboutTitle: '关于',
        aboutText: 'PowerShell IDE\n\nJavaScript / Web 版本\n支持 PowerShell 5.x / pwsh 7.x\n\n快捷键:\n  F5       运行脚本\n  F8       运行选中\n  Ctrl+N   新建\n  Ctrl+O   打开\n  Ctrl+S   保存\n  Ctrl+/   注释/取消\n  Ctrl+F   查找\n  Ctrl++/- 缩放字体',
        newFileHeader: '# PowerShell 脚本\n# F5 运行 | F8 选中运行 | Ctrl+/ 注释\n\n'
    },
    en: {
        menuFile: 'File',
        menuNew: 'New\tCtrl+N',
        menuOpen: 'Open\tCtrl+O',
        menuSave: 'Save\tCtrl+S',
        menuSaveAs: 'Save As\tCtrl+Shift+S',
        menuExit: 'Exit',
        menuEdit: 'Edit',
        menuUndo: 'Undo\tCtrl+Z',
        menuRedo: 'Redo\tCtrl+Y',
        menuCut: 'Cut\tCtrl+X',
        menuCopy: 'Copy\tCtrl+C',
        menuPaste: 'Paste\tCtrl+V',
        menuSelectAll: 'Select All\tCtrl+A',
        menuFind: 'Find\tCtrl+F',
        menuToggleComment: 'Toggle Comment\tCtrl+/',
        menuRun: 'Run',
        menuRunScript: 'Run Script\tF5',
        menuRunSelection: 'Run Selection\tF8',
        menuView: 'View',
        menuZoomIn: 'Zoom In\tCtrl+=',
        menuZoomOut: 'Zoom Out\tCtrl+-',
        menuZoomReset: 'Reset Zoom\tCtrl+0',
        menuLanguage: 'Language',
        menuLangZh: '中文',
        menuLangEn: 'English',
        menuHelp: 'Help',
        menuAbout: 'About',
        shellLabel: ' Shell:',
        runBtn: ' ▶ Run F5',
        runSelBtn: ' ▶ Selection F8',
        ready: 'Ready',
        posFmt: 'Ln %d, Col %d',
        findTitle: 'Find',
        findLabel: 'Find:',
        findBtn: 'Find',
        findCountFmt: 'Found %d match(es)',
        saveConfirmTitle: 'Save',
        saveConfirmMsg: 'File has been modified. Save?',
        openFailed: 'Open Failed',
        saveFailed: 'Save Failed',
        error: 'Error',
        runFailed: 'Run Failed',
        aboutTitle: 'About',
        aboutText: 'PowerShell IDE\n\nJavaScript / Web Version\nSupports PowerShell 5.x / pwsh 7.x\n\nShortcuts:\n  F5       Run Script\n  F8       Run Selection\n  Ctrl+N   New\n  Ctrl+O   Open\n  Ctrl+S   Save\n  Ctrl+/   Toggle Comment\n  Ctrl+F   Find\n  Ctrl++/- Zoom',
        newFileHeader: '# PowerShell Script\n# F5 Run | F8 Run Selection | Ctrl+/ Toggle Comment\n\n'
    }
};

// ============================================================
// PowerShell IDE 主类
// ============================================================
class PowerShellIDE {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.lang = 'zh';
        this.i18n = I18N[this.lang];
        this.currentFile = '';
        this.modified = false;
        this.fontSize = 15;
        this.definedFunctions = new Set();
        this.definedVars = new Set();
        this.compVisible = false;
        this.compItems = [];
        this.compWordStart = -1;
        this.hoverTimer = null;
        this.findText = '';
        
        this.init();
    }

    init() {
        this.createLayout();
        this.setupEditor();
        this.setupEvents();
        this.loadDefaultContent();
    }

    createLayout() {
        // 主容器样式
        this.container.style.cssText = `
            display: flex;
            flex-direction: column;
            height: 100vh;
            background-color: ${CONFIG.bgColor};
            color: ${CONFIG.fgColor};
            font-family: 'Consolas', 'Courier New', monospace;
            overflow: hidden;
        `;

        // 工具栏
        this.toolbar = document.createElement('div');
        this.toolbar.style.cssText = `
            display: flex;
            align-items: center;
            padding: 6px 10px;
            background-color: #2d2d2d;
            border-bottom: 1px solid #3c3c3c;
            gap: 8px;
            flex-shrink: 0;
        `;

        // Shell 标签
        const shellLabel = document.createElement('span');
        shellLabel.textContent = this.i18n.shellLabel;
        shellLabel.style.cssText = 'color: #ccc; font-size: 12px;';
        this.toolbar.appendChild(shellLabel);

        // Shell 下拉框
        this.shellSelect = document.createElement('select');
        this.shellSelect.style.cssText = `
            padding: 4px 8px;
            background: #3c3c3c;
            color: #d4d4d4;
            border: 1px solid #555;
            border-radius: 3px;
            font-size: 12px;
            min-width: 250px;
        `;
        this.shellSelect.innerHTML = '<option value="powershell">PowerShell 5.x</option><option value="pwsh">pwsh 7.x</option>';
        this.toolbar.appendChild(this.shellSelect);

        // 运行按钮
        this.runBtn = this.createButton(this.i18n.runBtn, '#007acc', () => this.runScript(false));
        this.runBtn.style.marginLeft = 'auto';
        this.toolbar.appendChild(this.runBtn);

        this.runSelBtn = this.createButton(this.i18n.runSelBtn, '#555', () => this.runScript(true));
        this.toolbar.appendChild(this.runSelBtn);

        this.container.appendChild(this.toolbar);

        // 编辑器区域
        this.editorWrapper = document.createElement('div');
        this.editorWrapper.style.cssText = `
            flex: 1;
            display: flex;
            position: relative;
            overflow: hidden;
        `;

        // 行号显示
        this.lineNumbers = document.createElement('div');
        this.lineNumbers.style.cssText = `
            width: 44px;
            background: #252526;
            color: ${CONFIG.lineFgColor};
            text-align: right;
            padding: 4px 8px 0 4px;
            font-size: ${this.fontSize}px;
            line-height: 1.5;
            overflow: hidden;
            user-select: none;
            border-right: 1px solid #3c3c3c;
            flex-shrink: 0;
        `;
        this.editorWrapper.appendChild(this.lineNumbers);

        // 文本编辑器
        this.editor = document.createElement('textarea');
        this.editor.style.cssText = `
            flex: 1;
            background: transparent;
            color: transparent;
            caret-color: ${CONFIG.cursorColor};
            border: none;
            outline: none;
            resize: none;
            padding: 4px 8px;
            font-size: ${this.fontSize}px;
            line-height: 1.5;
            font-family: 'Consolas', 'Courier New', monospace;
            white-space: pre;
            overflow-wrap: normal;
            overflow-x: auto;
            overflow-y: auto;
            tab-size: 4;
            position: absolute;
            top: 0;
            left: 53px;
            right: 0;
            bottom: 23px;
            z-index: 2;
            letter-spacing: 0;
        `;
        this.editor.spellcheck = false;
        this.editorWrapper.appendChild(this.editor);

        // 高亮层
        this.highlightLayer = document.createElement('div');
        this.highlightLayer.style.cssText = `
            position: absolute;
            top: 0;
            left: 51px;
            right: 0;
            bottom: 21px;
            padding: 4px 8px;
            font-size: ${this.fontSize}px;
            line-height: 1.5;
            font-family: 'Consolas', 'Courier New', monospace;
            white-space: pre;
            overflow: hidden;
            pointer-events: none;
            z-index: 1;
            tab-size: 4;
            letter-spacing: 0;
        `;
        this.editorWrapper.appendChild(this.highlightLayer);

        this.container.appendChild(this.editorWrapper);

        // 状态栏
        this.statusBar = document.createElement('div');
        this.statusBar.style.cssText = `
            display: flex;
            justify-content: space-between;
            padding: 3px 12px;
            background: ${CONFIG.statusBgColor};
            color: ${CONFIG.statusFgColor};
            font-size: 12px;
            flex-shrink: 0;
        `;
        this.statusBar.innerHTML = `<span id="status-left">${this.i18n.ready}</span><span id="status-right">行 1, 列 1   UTF-8</span>`;
        this.container.appendChild(this.statusBar);

        // 悬停提示
        this.tooltip = document.createElement('div');
        this.tooltip.style.cssText = `
            position: fixed;
            background: #252526;
            color: #d4d4d4;
            border: 1px solid #454545;
            padding: 8px 12px;
            border-radius: 4px;
            font-size: 13px;
            font-family: 'Consolas', 'Courier New', monospace;
            white-space: pre-line;
            max-width: 430px;
            z-index: 9999;
            display: none;
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
            pointer-events: none;
        `;
        document.body.appendChild(this.tooltip);

        // 查找对话框
        this.createFindDialog();
    }

    createButton(text, bgColor, onClick) {
        const btn = document.createElement('button');
        btn.textContent = text;
        btn.style.cssText = `
            padding: 5px 14px;
            background: ${bgColor};
            color: white;
            border: none;
            border-radius: 3px;
            font-size: 12px;
            cursor: pointer;
            font-weight: bold;
        `;
        btn.addEventListener('click', onClick);
        return btn;
    }

    createFindDialog() {
        this.findDialog = document.createElement('div');
        this.findDialog.style.cssText = `
            position: fixed;
            top: 46px;
            right: 20px;
            background: #2d2d2d;
            border: 1px solid #454545;
            padding: 12px;
            border-radius: 4px;
            z-index: 9998;
            display: none;
            box-shadow: 0 4px 12px rgba(0,0,0,0.5);
        `;

        const findLabel = document.createElement('span');
        findLabel.textContent = this.i18n.findLabel;
        findLabel.style.cssText = 'color: #ccc; margin-right: 8px; font-size: 13px;';

        this.findInput = document.createElement('input');
        this.findInput.type = 'text';
        this.findInput.style.cssText = `
            padding: 4px 8px;
            background: #3c3c3c;
            color: #d4d4d4;
            border: 1px solid #555;
            border-radius: 3px;
            font-size: 13px;
            width: 180px;
            outline: none;
        `;

        this.findBtn = document.createElement('button');
        this.findBtn.textContent = this.i18n.findBtn;
        this.findBtn.style.cssText = `
            padding: 5px 12px;
            background: #007acc;
            color: white;
            border: none;
            border-radius: 3px;
            font-size: 12px;
            cursor: pointer;
            margin-left: 8px;
        `;
        this.findBtn.addEventListener('click', () => this.highlightFindAll());

        this.findResult = document.createElement('span');
        this.findResult.style.cssText = 'color: #aaa; font-size: 12px; margin-left: 8px;';

        this.findDialog.appendChild(findLabel);
        this.findDialog.appendChild(this.findInput);
        this.findDialog.appendChild(this.findBtn);
        this.findDialog.appendChild(this.findResult);

        const closeBtn = document.createElement('span');
        closeBtn.textContent = '×';
        closeBtn.style.cssText = `
            float: right;
            cursor: pointer;
            color: #888;
            font-size: 18px;
            margin-left: 10px;
        `;
        closeBtn.addEventListener('click', () => this.findDialog.style.display = 'none');
        this.findDialog.appendChild(closeBtn);

        document.body.appendChild(this.findDialog);
    }

    setupEditor() {
        this.editor.addEventListener('scroll', () => {
            this.highlightLayer.scrollTop = this.editor.scrollTop;
            this.highlightLayer.scrollLeft = this.editor.scrollLeft;
            this.updateLineNumbers();
        });

        this.editor.addEventListener('input', () => {
            this.modified = true;
            this.updateTitle();
            this.highlightSyntax();
            this.updateLineNumbers();
            this.collectDefinedSymbols();
        });

        this.editor.addEventListener('keydown', (e) => this.handleKeyDown(e));

        this.editor.addEventListener('mouseup', () => this.showHoverTip());
        this.editor.addEventListener('mousemove', (e) => {
            if (this.hoverTimer) clearTimeout(this.hoverTimer);
            this.hoverTimer = setTimeout(() => this.showHoverTip(), 350);
        });
        this.editor.addEventListener('mouseleave', () => {
            if (this.hoverTimer) clearTimeout(this.hoverTimer);
            this.hideTooltip();
        });

        this.editor.addEventListener('click', () => this.updateStatusBar());
    }

    setupEvents() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'f') {
                e.preventDefault();
                this.toggleFindDialog();
            }
        });
    }

    loadDefaultContent() {
        this.editor.value = this.i18n.newFileHeader;
        this.highlightSyntax();
        this.updateLineNumbers();
        this.updateStatusBar();
        this.collectDefinedSymbols();
    }

    highlightSyntax() {
        const text = this.editor.value;
        const lines = text.split('\n');
        let html = '';

        for (let i = 0; i < lines.length; i++) {
            html += this.highlightLine(lines[i]) + '\n';
        }

        this.highlightLayer.innerHTML = html;
    }

    highlightLine(line) {
        if (!line) return '<br>';

        let result = '';
        let i = 0;
        const len = line.length;

        while (i < len) {
            if (line[i] === '#') {
                result += `<span style="color: ${CONFIG.commentColor}">${this.escapeHtml(line.substring(i))}</span>`;
                break;
            }

            if (line[i] === "'") {
                let j = i + 1;
                while (j < len && line[j] !== "'") j++;
                if (j < len) j++;
                result += `<span style="color: ${CONFIG.stringColor}">${this.escapeHtml(line.substring(i, j))}</span>`;
                i = j;
                continue;
            }

            if (line[i] === '"') {
                let j = i + 1;
                while (j < len) {
                    if (line[j] === '`' && j + 1 < len) { j += 2; continue; }
                    if (line[j] === '"') { j++; break; }
                    j++;
                }
                result += `<span style="color: ${CONFIG.stringColor}">${this.escapeHtml(line.substring(i, j))}</span>`;
                i = j;
                continue;
            }

            if (line[i] === '$' && i + 1 < len && this.isAlpha(line[i+1])) {
                let j = i + 1;
                while (j < len && (this.isAlphaNum(line[j]) || line[j] === '_' || line[j] === ':')) j++;
                result += `<span style="color: ${CONFIG.variableColor}">${this.escapeHtml(line.substring(i, j))}</span>`;
                i = j;
                continue;
            }

            if (line[i] === '-' && i + 1 < len && this.isAlpha(line[i+1])) {
                let j = i + 1;
                while (j < len && this.isAlpha(line[j])) j++;
                const word = line.substring(i, j);
                
                if (OPERATOR_DOCS[word]) {
                    result += `<span style="color: ${CONFIG.operatorColor}">${this.escapeHtml(word)}</span>`;
                } else if (i === 0 || line[i-1] === ' ' || line[i-1] === '\t') {
                    result += `<span style="color: ${CONFIG.paramColor}">${this.escapeHtml(word)}</span>`;
                } else {
                    result += this.escapeHtml(word);
                }
                i = j;
                continue;
            }

            if (this.isDigit(line[i]) && (i === 0 || !this.isWordChar(line[i-1]))) {
                let j = i;
                while (j < len && (this.isDigit(line[j]) || line[j] === '.')) j++;
                if (j < len && (line[j] === 'x' || line[j] === 'X')) {
                    j++;
                    while (j < len && this.isHex(line[j])) j++;
                }
                result += `<span style="color: ${CONFIG.numberColor}">${this.escapeHtml(line.substring(i, j))}</span>`;
                i = j;
                continue;
            }

            if (this.isAlpha(line[i]) || line[i] === '_' || line[i] === '?') {
                let j = i;
                while (j < len && (this.isAlphaNum(line[j]) || line[j] === '_' || line[j] === '-')) j++;
                const word = line.substring(i, j);
                
                let color = null;

                if (PS_KEYWORDS.includes(word.toLowerCase())) {
                    color = CONFIG.keywordColor;
                } else if (PS_CMDLETS.includes(word)) {
                    color = CONFIG.cmdletColor;
                } else if (PS_ALIASES.includes(word.toLowerCase())) {
                    color = CONFIG.aliasColor;
                } else if (this.definedFunctions.has(word)) {
                    color = CONFIG.funcNameColor;
                }

                if (color) {
                    result += `<span style="color: ${color}">${this.escapeHtml(word)}</span>`;
                } else {
                    result += this.escapeHtml(word);
                }
                i = j;
                continue;
            }

            if (line[i] === '[') {
                let j = i + 1;
                while (j < len && line[j] !== ']' && (this.isAlphaNum(line[j]) || line[j] === '.' || line[j] === '_')) j++;
                if (j < len && line[j] === ']') {
                    j++;
                    result += `<span style="color: ${CONFIG.dotnetColor}">${this.escapeHtml(line.substring(i, j))}</span>`;
                    i = j;
                    continue;
                }
            }

            if (line[i] === '@' && i + 1 < len && line[i+1] === '{') {
                result += `<span style="color: ${CONFIG.hashtableColor}">@</span>`;
                i++;
                continue;
            }

            if ('{}()[]'.includes(line[i])) {
                result += `<span style="color: ${CONFIG.bracketColor}">${this.escapeHtml(line[i])}</span>`;
                i++;
                continue;
            }

            result += this.escapeHtml(line[i]);
            i++;
        }

        return result;
    }

    escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ /g, '&nbsp;');
    }

    isAlpha(c) {
        return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c.charCodeAt(0) >= 128;
    }

    isDigit(c) {
        return c >= '0' && c <= '9';
    }

    isHex(c) {
        return this.isDigit(c) || (c >= 'a' && c <= 'f') || (c >= 'A' && c <= 'F');
    }

    isAlphaNum(c) {
        return this.isAlpha(c) || this.isDigit(c);
    }

    isWordChar(c) {
        return this.isAlphaNum(c) || c === '_' || c === '-';
    }

    collectDefinedSymbols() {
        this.definedFunctions.clear();
        this.definedVars.clear();
        
        const text = this.editor.value;
        const lines = text.split('\n');
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            
            const funcMatch = line.match(/^\s*(function|filter)\s+([\w.-]+)/i);
            if (funcMatch) {
                this.definedFunctions.add(funcMatch[2]);
            }
            
            const varMatches = line.match(/\$([a-zA-Z_]\w*)/g);
            if (varMatches) {
                varMatches.forEach(v => {
                    this.definedVars.add(v.substring(1));
                });
            }
        }
    }

    updateLineNumbers() {
        const lines = this.editor.value.split('\n');
        let html = '';
        for (let i = 1; i <= lines.length; i++) {
            html += i + '<br>';
        }
        this.lineNumbers.innerHTML = html;
    }

    updateStatusBar() {
        const pos = this.editor.selectionStart;
        const text = this.editor.value;
        const before = text.substring(0, pos);
        const line = before.split('\n').length;
        const col = pos - before.lastIndexOf('\n');
        
        document.getElementById('status-left').textContent = this.i18n.ready;
        document.getElementById('status-right').textContent = 
            this.i18n.posFmt.replace('%d', line).replace('%d', col) + '   UTF-8';
    }

    updateTitle() {
        let title = 'PowerShell IDE';
        if (this.currentFile) {
            const name = this.currentFile.split('/').pop().split('\\').pop();
            title += ' - ' + name;
        }
        if (this.modified) title += ' ●';
        document.title = title;
    }

    showHoverTip() {
        const pos = this.editor.selectionStart;
        const text = this.editor.value;
        
        let start = pos;
        while (start > 0 && (this.isWordChar(text[start-1]) || text[start-1] === '$' || text[start-1] === '-')) {
            start--;
        }
        
        let end = pos;
        while (end < text.length && (this.isWordChar(text[end]) || text[end] === '$' || text[end] === '-')) {
            end++;
        }
        
        const word = text.substring(start, end);
        if (!word) {
            this.hideTooltip();
            return;
        }
        
        let doc = '';
        
        if (CMDLET_DOCS[word]) {
            doc = CMDLET_DOCS[word];
        } else if (ALIAS_MAP[word.toLowerCase()]) {
            const cmdlet = ALIAS_MAP[word.toLowerCase()];
            const cmdDoc = CMDLET_DOCS[cmdlet] || '';
            doc = `📖 ${word} → ${cmdlet}\n${cmdDoc}`;
        } else if (KEYWORD_DOCS[word]) {
            doc = KEYWORD_DOCS[word];
        } else if (OPERATOR_DOCS[word]) {
            doc = OPERATOR_DOCS[word];
        } else if (word.startsWith('$') && BUILTIN_VARS[word]) {
            doc = BUILTIN_VARS[word];
        }
        
        if (!doc) {
            this.hideTooltip();
            return;
        }
        
        const rect = this.editor.getBoundingClientRect();
        const scrollTop = this.editor.scrollTop;
        const scrollLeft = this.editor.scrollLeft;
        
        const lineHeight = this.fontSize * 1.5;
        const charWidth = this.fontSize * 0.61;
        const lines = text.substring(0, pos).split('\n');
        const lineNum = lines.length;
        const colNum = lines[lines.length-1].length;
        
        const x = rect.left + colNum * charWidth - scrollLeft + 54;
        const y = rect.top + (lineNum - 1) * lineHeight - scrollTop + 34;
        
        this.tooltip.style.left = Math.min(x + 16, window.innerWidth - 440) + 'px';
        this.tooltip.style.top = Math.min(y + 16, window.innerHeight - 190) + 'px';
        this.tooltip.textContent = doc;
        this.tooltip.style.display = 'block';
    }

    hideTooltip() {
        this.tooltip.style.display = 'none';
    }

    toggleFindDialog() {
        this.findDialog.style.display = this.findDialog.style.display === 'none' ? 'block' : 'none';
        if (this.findDialog.style.display === 'block') {
            this.findInput.focus();
            this.findInput.select();
        }
    }

    highlightFindAll() {
        const searchText = this.findInput.value;
        if (!searchText) return;
        
        this.findText = searchText;
        const text = this.editor.value;
        let count = 0;
        let pos = 0;
        
        while (pos < text.length) {
            const idx = text.indexOf(searchText, pos);
            if (idx === -1) break;
            count++;
            pos = idx + searchText.length;
        }
        
        this.findResult.textContent = this.i18n.findCountFmt.replace('%d', count);
        this.highlightSyntax();
    }

    handleKeyDown(e) {
        const ctrl = e.ctrlKey || e.metaKey;
        const shift = e.shiftKey;
        
        if (ctrl && !shift && e.key === 'n') {
            e.preventDefault();
            this.newFile();
        } else if (ctrl && !shift && e.key === 'o') {
            e.preventDefault();
            this.openFile();
        } else if (ctrl && !shift && e.key === 's') {
            e.preventDefault();
            this.saveFile();
        } else if (ctrl && shift && e.key === 'S') {
            e.preventDefault();
            this.saveFileAs();
        } else if (ctrl && !shift && e.key === 'f') {
            e.preventDefault();
            this.toggleFindDialog();
        } else if (ctrl && !shift && e.key === '/') {
            e.preventDefault();
            this.toggleComment();
        } else if (ctrl && !shift && (e.key === '=' || e.key === '+')) {
            e.preventDefault();
            this.zoomFont(1);
        } else if (ctrl && !shift && (e.key === '-' || e.key === '_')) {
            e.preventDefault();
            this.zoomFont(-1);
        } else if (ctrl && !shift && e.key === '0') {
            e.preventDefault();
            this.zoomFont(0);
        } else if (e.key === 'F5') {
            e.preventDefault();
            this.runScript(false);
        } else if (e.key === 'F8') {
            e.preventDefault();
            this.runScript(true);
        } else if (e.key === 'Tab') {
            e.preventDefault();
            this.handleTab(shift);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            this.handleEnter();
        } else if (this.isAutoPair(e.key)) {
            e.preventDefault();
            this.handleAutoPair(e.key);
        }
    }

    isAutoPair(ch) {
        return ['(', '[', '{', "'", '"'].includes(ch);
    }

    handleAutoPair(ch) {
        const pairs = {'(': ')', '[': ']', '{': '}', "'": "'", '"': '"'};
        const close = pairs[ch];
        
        const start = this.editor.selectionStart;
        const end = this.editor.selectionEnd;
        
        if (start !== end) {
            const selected = this.editor.value.substring(start, end);
            const wrapped = ch + selected + close;
            this.editor.setRangeText(wrapped, start, end, 'end');
        } else {
            this.editor.setRangeText(ch + close, start, start, 'end');
            this.editor.selectionStart = start + 1;
            this.editor.selectionEnd = start + 1;
        }
        
        this.highlightSyntax();
        this.updateStatusBar();
    }

    handleEnter() {
        const pos = this.editor.selectionStart;
        const text = this.editor.value;
        const before = text.substring(0, pos);
        const lineStart = before.lastIndexOf('\n') + 1;
        const currentLine = before.substring(lineStart);
        
        let indent = '';
        for (let i = 0; i < currentLine.length; i++) {
            if (currentLine[i] === ' ' || currentLine[i] === '\t') {
                indent += currentLine[i];
            } else {
                break;
            }
        }
        
        const trimmed = currentLine.trimEnd();
        if (trimmed.endsWith('{')) {
            indent += '    ';
        }
        
        this.editor.setRangeText('\n' + indent, pos, pos, 'end');
        this.highlightSyntax();
        this.updateLineNumbers();
        this.updateStatusBar();
    }

    handleTab(shift) {
        const start = this.editor.selectionStart;
        const end = this.editor.selectionEnd;
        
        if (start === end) {
            this.editor.setRangeText('    ', start, start, 'end');
        } else {
            const text = this.editor.value;
            const lines = text.split('\n');
            
            let charPos = 0;
            let actualStart = -1;
            let actualEnd = -1;
            
            for (let i = 0; i < lines.length; i++) {
                const lineLen = lines[i].length + 1;
                if (actualStart === -1 && charPos + lineLen > start) {
                    actualStart = i;
                }
                if (charPos + lineLen > end) {
                    actualEnd = i;
                    break;
                }
                charPos += lineLen;
            }
            
            if (actualEnd === -1) actualEnd = lines.length - 1;
            
            const newLines = [...lines];
            for (let i = actualStart; i <= actualEnd; i++) {
                if (shift) {
                    if (newLines[i].startsWith('    ')) {
                        newLines[i] = newLines[i].substring(4);
                    } else if (newLines[i].startsWith('\t')) {
                        newLines[i] = newLines[i].substring(1);
                    }
                } else {
                    newLines[i] = '    ' + newLines[i];
                }
            }
            
            this.editor.value = newLines.join('\n');
            this.highlightSyntax();
            this.updateLineNumbers();
        }
    }

    toggleComment() {
        const start = this.editor.selectionStart;
        const end = this.editor.selectionEnd;
        const text = this.editor.value;
        const lines = text.split('\n');
        
        let lineStart = 0;
        let lineEnd = 0;
        let charPos = 0;
        
        for (let i = 0; i < lines.length; i++) {
            const lineLen = lines[i].length + 1;
            if (lineStart === 0 && charPos + lineLen > start) {
                lineStart = i;
            }
            if (charPos + lineLen > end) {
                lineEnd = i;
                break;
            }
            charPos += lineLen;
        }
        
        if (lineEnd === 0) lineEnd = lines.length - 1;
        
        let allCommented = true;
        for (let i = lineStart; i <= lineEnd; i++) {
            const trimmed = lines[i].trimStart();
            if (trimmed && !trimmed.startsWith('#')) {
                allCommented = false;
                break;
            }
        }
        
        for (let i = lineStart; i <= lineEnd; i++) {
            if (allCommented) {
                const idx = lines[i].indexOf('#');
                if (idx !== -1) {
                    let removeLen = 1;
                    if (lines[i][idx + 1] === ' ') removeLen = 2;
                    lines[i] = lines[i].substring(0, idx) + lines[i].substring(idx + removeLen);
                }
            } else {
                const indent = lines[i].match(/^(\s*)/)[1];
                lines[i] = indent + '# ' + lines[i].substring(indent.length);
            }
        }
        
        this.editor.value = lines.join('\n');
        this.highlightSyntax();
        this.updateLineNumbers();
        this.modified = true;
        this.updateTitle();
    }

    zoomFont(delta) {
        if (delta === 0) {
            this.fontSize = 15;
        } else {
            this.fontSize = Math.max(10, Math.min(32, this.fontSize + delta));
        }
        
        this.editor.style.fontSize = this.fontSize + 'px';
        this.highlightLayer.style.fontSize = this.fontSize + 'px';
        this.lineNumbers.style.fontSize = this.fontSize + 'px';
        this.highlightSyntax();
    }

    checkSave() {
        if (!this.modified) return true;
        return confirm(this.i18n.saveConfirmMsg);
    }

    newFile() {
        if (!this.checkSave()) return;
        this.editor.value = this.i18n.newFileHeader;
        this.currentFile = '';
        this.modified = false;
        this.updateTitle();
        this.highlightSyntax();
        this.updateLineNumbers();
        this.updateStatusBar();
        this.collectDefinedSymbols();
    }

    openFile() {
        if (!this.checkSave()) return;
        
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.ps1,.psm1,.psd1,.txt';
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (event) => {
                this.editor.value = event.target.result;
                this.currentFile = file.name;
                this.modified = false;
                this.updateTitle();
                this.highlightSyntax();
                this.updateLineNumbers();
                this.updateStatusBar();
                this.collectDefinedSymbols();
            };
            reader.readAsText(file);
        });
        input.click();
    }

    saveFile() {
        if (!this.currentFile) {
            this.saveFileAs();
            return;
        }
        
        this.downloadFile(this.currentFile, this.editor.value);
        this.modified = false;
        this.updateTitle();
    }

    saveFileAs() {
        const filename = prompt('文件名:', this.currentFile || 'script.ps1');
        if (!filename) return;
        
        this.currentFile = filename;
        this.downloadFile(filename, this.editor.value);
        this.modified = false;
        this.updateTitle();
    }

    downloadFile(filename, content) {
        const blob = new Blob(['\ufeff' + content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    }

    runScript(selection) {
        let code;
        if (selection) {
            const start = this.editor.selectionStart;
            const end = this.editor.selectionEnd;
            if (start === end) {
                const text = this.editor.value;
                const before = text.substring(0, start);
                const lineStart = before.lastIndexOf('\n') + 1;
                const lineEnd = text.indexOf('\n', start);
                code = text.substring(lineStart, lineEnd === -1 ? text.length : lineEnd);
            } else {
                code = this.editor.value.substring(start, end);
            }
        } else {
            code = this.editor.value;
        }
        
        code = code.trim();
        if (!code) return;
        
        const resultWindow = window.open('', '_blank', 'width=800,height=550');
        if (!resultWindow) {
            alert('请允许弹出窗口以显示运行结果');
            return;
        }
        
        const shell = this.shellSelect.value;
        resultWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>PowerShell IDE - 运行结果</title>
                <style>
                    body { background: #1e1e1e; color: #d4d4d4; font-family: 'Consolas', 'Courier New', monospace; padding: 20px; margin: 0; }
                    .header { background: #007acc; color: white; padding: 10px 20px; margin: -20px -20px 20px -20px; font-size: 14px; }
                    .code { background: #252526; padding: 15px; border-radius: 4px; margin-bottom: 20px; white-space: pre-wrap; border: 1px solid #3c3c3c; }
                    .output { color: #6a9955; }
                    .note { color: #888; font-style: italic; margin-top: 20px; border-top: 1px solid #333; padding-top: 10px; }
                </style>
            </head>
            <body>
                <div class="header">PowerShell IDE - 运行结果 (Shell: ${shell})</div>
                <div class="code">${this.escapeHtml(code)}</div>
                <div class="output">
                    <p>✅ 脚本已提交执行</p>
                    <p>💡 在本地环境中，此脚本将通过 ${shell} 执行。</p>
                </div>
                <div class="note">
                    注意: 浏览器环境不支持直接执行 PowerShell。<br>
                    请将代码复制到本地 PowerShell 终端中运行。
                </div>
            </body>
            </html>
        `);
        resultWindow.document.close();
    }
}

// ============================================================
// 初始化
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('pside-container');
    if (!container) {
        const div = document.createElement('div');
        div.id = 'pside-container';
        div.style.height = '100vh';
        document.body.style.margin = '0';
        document.body.style.padding = '0';
        document.body.style.overflow = 'hidden';
        document.body.appendChild(div);
    }
    
    window.pside = new PowerShellIDE('pside-container');
});
