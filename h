[33mcommit 891ff2078624c07e368d7e18b498f3ef92bc151b[m[33m ([m[1;36mHEAD[m[33m -> [m[1;32mmain[m[33m)[m
Author: joaoguilhermecarv12-lgtm <joaoguilhermecarv12@gmail.com>
Date:   Sun Dec 20 17:30:58 2026 -0300

    feat: aplicar efeito Liquid Metal nos botões existentes

 package-lock.json                          |   7 [32m+[m
 package.json                               |   1 [32m+[m
 src/app/page.tsx                           |  23 [32m+[m[31m-[m
 src/components/auth/ForgotPasswordForm.tsx |  12 [32m+[m[31m-[m
 src/components/auth/LoginForm.tsx          |  24 [32m+[m[31m-[m
 src/components/auth/RegisterForm.tsx       |  20 [32m+[m[31m-[m
 src/components/auth/ResetPasswordForm.tsx  |  23 [32m+[m[31m-[m
 src/components/auth/fields.tsx             |  71 [32m+++[m[31m--[m
 src/components/ui/liquid-metal-button.tsx  | 474 [32m+++++++++++++++++++++++++++++[m
 src/components/ui/not-found-2.tsx          |  20 [32m+[m[31m-[m
 10 files changed, 608 insertions(+), 67 deletions(-)
