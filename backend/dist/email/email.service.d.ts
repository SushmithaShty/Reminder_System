import { OnModuleInit } from '@nestjs/common';
export declare class EmailService implements OnModuleInit {
    private transporter;
    onModuleInit(): void;
    sendEmail(to: string, subject: string, text: string): Promise<void>;
}
