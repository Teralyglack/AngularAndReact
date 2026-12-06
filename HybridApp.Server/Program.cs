
using Microsoft.AspNetCore.Authentication.Cookies;

var builder = WebApplication.CreateBuilder(args);

// ======================================
// 1. СЕРВИСЫ
// ======================================

// Контроллеры API
builder.Services.AddControllers();

// OpenAPI
builder.Services.AddOpenApi();

// ======================================
// 2. ОБЩАЯ COOKIE-АВТОРИЗАЦИЯ
// ======================================

builder.Services
    .AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.Cookie.Name = "SharedAuth";
        options.Cookie.Path = "/";
        options.Cookie.HttpOnly = true;
        options.Cookie.SameSite = SameSiteMode.Lax;
        options.Cookie.SecurePolicy = CookieSecurePolicy.Always;

        options.Events.OnRedirectToLogin = context =>
        {
            context.Response.StatusCode = StatusCodes.Status401Unauthorized;
            return Task.CompletedTask;
        };

        options.Events.OnRedirectToAccessDenied = context =>
        {
            context.Response.StatusCode = StatusCodes.Status403Forbidden;
            return Task.CompletedTask;
        };
    });

builder.Services.AddAuthorization();

// ======================================
// 3. СОЗДАНИЕ ПРИЛОЖЕНИЯ
// ======================================

var app = builder.Build();

// ======================================
// 4. OPENAPI
// ======================================

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// ======================================
// 5. MIDDLEWARE
// ======================================

app.UseHttpsRedirection();

app.UseStaticFiles();

app.UseRouting();

// Авторизация
app.UseAuthentication();
app.UseAuthorization();

// ======================================
// 6. API КОНТРОЛЛЕРЫ
// ======================================

app.MapControllers();

// ======================================
// 7. ГЛАВНАЯ СТРАНИЦА
// ======================================

app.MapGet("/", () => Results.Redirect("/react"));

// ======================================
// 8. REACT
// ======================================

app.MapFallbackToFile(
    "/react/{*path:nonfile}",
    "react/index.html"
);

// ======================================
// 9. ANGULAR
// ======================================

app.MapFallbackToFile(
    "/angular/{*path:nonfile}",
    "angular/index.html"
);

// ======================================
// 10. ЗАПУСК
// ======================================

app.Run();
