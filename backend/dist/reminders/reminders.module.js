"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RemindersModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const reminders_model_1 = require("./reminders.model");
const reminders_controller_1 = require("./reminders.controller");
const reminders_scheduler_1 = require("./reminders.scheduler");
const email_module_1 = require("../email/email.module");
let RemindersModule = class RemindersModule {
};
exports.RemindersModule = RemindersModule;
exports.RemindersModule = RemindersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: reminders_model_1.Reminder.name, schema: reminders_model_1.ReminderSchema }]),
            email_module_1.EmailModule,
        ],
        controllers: [reminders_controller_1.RemindersController],
        providers: [reminders_scheduler_1.RemindersScheduler],
    })
], RemindersModule);
//# sourceMappingURL=reminders.module.js.map