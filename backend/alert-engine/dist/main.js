"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const helmet_1 = require("helmet");
const cookieParser = require("cookie-parser");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        cors: {
            origin: [/^https?:\/\/localhost:\d+$/],
            credentials: true,
        },
    });
    app.use((0, helmet_1.default)());
    app.use(cookieParser());
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
    }));
    app.setGlobalPrefix('api');
    await app.listen(process.env.PORT || 3001);
}
bootstrap().catch((err) => {
    console.error('Failed to bootstrap alert-engine', err);
    process.exit(1);
});
//# sourceMappingURL=main.js.map