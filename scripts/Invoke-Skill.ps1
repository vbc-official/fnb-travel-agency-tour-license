<#
.SYNOPSIS
PowerShell runner for standalone skill repository fnb-travel-agency-tour-license.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/fnb-travel-agency-tour-license'
)

$ErrorActionPreference = 'Stop'
$SkillId = '316'
$SkillSlug = 'fnb-travel-agency-tour-license'
$RepoUrl = 'https://github.com/vbc-official/fnb-travel-agency-tour-license.git'

$RequiredInputs = @(
    @{ Field = 'Phạm vi kinh doanh lữ hành'; Detail = 'Lữ hành nội địa, Lữ hành quốc tế Inbound (đón khách vào), Outbound (đưa khách ra nước ngoài) hoặc cả hai.' },
    @{ Field = 'Hồ sơ pháp nhân doanh nghiệp'; Detail = 'Giấy chứng nhận đăng ký doanh nghiệp có mã ngành 7912 (Điều hành tua du lịch) - lưu ý Hộ kinh doanh không được cấp phép lữ hành.' },
    @{ Field = 'Bằng cấp người phụ trách lữ hành'; Detail = 'Bằng tốt nghiệp Trung cấp/Cao đẳng/Đại học trở lên chuyên ngành về lữ hành hoặc bằng ngành khác kèm Chứng chỉ nghiệp vụ điều hành du lịch nội địa/quốc tế.' },
    @{ Field = 'Khả năng tài chính ký quỹ'; Detail = 'Ngân hàng thương mại dự kiến mở tài khoản phong tỏa ký quỹ kinh doanh dịch vụ lữ hành.' }
)
$Checklist = @(
    'Danh mục kiểm tra điều kiện cấp phép (Pháp nhân, Nhân sự phụ trách, Ký quỹ ngân hàng) cho từng loại hình lữ hành.',
    'Bộ hồ sơ mẫu đầy đủ theo Thông tư 06/2017/TT-BVHTTDL (Đơn đề nghị, Quyết định bổ nhiệm người phụ trách).',
    'Hướng dẫn thủ tục làm việc với Ngân hàng thương mại để lấy Giấy chứng nhận ký quỹ đúng chuẩn.',
    'Checklist nghĩa vụ tuân thủ sau cấp phép (Bảo hiểm du lịch, Thẻ HDV, Hợp đồng lữ hành, Báo cáo định kỳ).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Thủ tục xin Giấy phép kinh doanh dịch vụ lữ hành nội địa và quốc tế'
            Category = 'F&B, Nhà hàng, Khách sạn & Du lịch'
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
