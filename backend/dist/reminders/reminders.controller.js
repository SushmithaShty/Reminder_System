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
exports.RemindersController = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const reminders_model_1 = require("./reminders.model");
let RemindersController = class RemindersController {
    reminderModel;
    constructor(reminderModel) {
        this.reminderModel = reminderModel;
    }
    async createReminder(body) {
        const reminder = new this.reminderModel({
            email: body.email,
            message: body.message,
            remindAt: new Date(body.remindAt),
        });
        await reminder.save();
        return { success: true, reminder };
    }
    async getReminderHistory(email) {
        const filter = email ? { email } : {};
        const reminders = await this.reminderModel.find(filter).sort({ remindAt: -1 }).exec();
        return { success: true, reminders };
    }
};
exports.RemindersController = RemindersController;
__decorate([
    (0, common_1.Post)('create'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RemindersController.prototype, "createReminder", null);
__decorate([
    (0, common_1.Get)('history'),
    __param(0, (0, common_1.Query)('email')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RemindersController.prototype, "getReminderHistory", null);
exports.RemindersController = RemindersController = __decorate([
    (0, common_1.Controller)('reminders'),
    __param(0, (0, mongoose_1.InjectModel)(reminders_model_1.Reminder.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], RemindersController);
//# sourceMappingURL=reminders.controller.js.map