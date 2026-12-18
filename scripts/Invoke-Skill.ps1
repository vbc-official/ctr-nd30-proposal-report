<#
.SYNOPSIS
PowerShell runner for standalone skill repository ctr-nd30-proposal-report.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ctr-nd30-proposal-report'
)

$ErrorActionPreference = 'Stop'
$SkillId = '103'
$SkillSlug = 'ctr-nd30-proposal-report'
$RepoUrl = 'https://github.com/vbc-official/ctr-nd30-proposal-report.git'

$RequiredInputs = @(
    @{ Field = 'Đơn vị lập & Cấp phê duyệt'; Detail = 'Tên phòng ban/bộ phận đề xuất và cá nhân/hội đồng có thẩm quyền duyệt.' },
    @{ Field = 'Loại văn bản & Chủ đề'; Detail = 'Tờ trình (xin duyệt gì) hoặc Báo cáo (tổng kết giai đoạn/vấn đề gì).' },
    @{ Field = 'Số liệu & Căn cứ thực tế'; Detail = 'Báo giá, số liệu doanh thu/chi phí, KPI đạt được, tồn tại và nguyên nhân.' },
    @{ Field = 'Các phương án đề xuất (với Tờ trình)'; Detail = 'Ít nhất 1-2 phương án kèm ưu/nhược điểm, dự toán kinh phí và tiến độ.' },
    @{ Field = 'Kiến nghị cụ thể'; Detail = 'Nội dung mong muốn cấp trên phê duyệt hoặc chỉ đạo giải quyết.' }
)
$Checklist = @(
    'Bản thảo Tờ trình hoặc Báo cáo đúng thể thức NĐ 30/2020/NĐ-CP.',
    'Bảng tổng hợp số liệu tài chính, KPI hoặc so sánh phương án rõ ràng.',
    'Khung phê duyệt (đối với Tờ trình) và danh mục tài liệu đính kèm đầy đủ.',
    'Chữ ký người lập/trình và Nơi nhận đúng quy trình lưu văn thư.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Soạn thảo Tờ trình và Báo cáo tổng kết chuẩn thể thức hành chính'
            Category = 'Hợp đồng B2B & Hành chính Nghị định 30/2020'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
