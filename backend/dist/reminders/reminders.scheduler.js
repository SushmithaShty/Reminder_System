"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RemindersScheduler = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const reminders_model_1 = require("./reminders.model");
const email_service_1 = require("../email/email.service");
let RemindersScheduler = class RemindersScheduler {
    reminderModel;
    emailService;
    constructor(reminderModel, emailService) {
        this.reminderModel = reminderModel;
        this.emailService = emailService;
    }
    async handleCron() {
        const now = new Date();
        const reminders = await this.reminderModel.find({
            remindAt: { $lte: now },
            sent: false,
        });
        for (const reminder of reminders) {
            await this.emailService.sendEmail(reminder.email, 'Reminder Notification', reminder.message);
            reminder.sent = true;
            await reminder.save();
        }
    }
};
exports.RemindersScheduler = RemindersScheduler;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RemindersScheduler.prototype, "handleCron", null);
exports.RemindersScheduler = RemindersScheduler = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(reminders_model_1.Reminder.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        email_service_1.EmailService])
], RemindersScheduler);
//# sourceMappingURL=reminders.scheduler.js.map