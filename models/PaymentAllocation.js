const mongoose = require('mongoose');

const PaymentAllocationSchema =
    new mongoose.Schema(
        {
            payment: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Payment',
                required: true
            },

            invoice: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Invoice',
                required: true
            },

            amount: {
                type: Number,
                required: true,
                min: 0.01
            },

            currency: {
                type: String,
                uppercase: true,
                match: /^[A-Z]{3}$/,
                default: process.env.DEFAULT_CURRENCY || 'EGP'
            },

            exchange_rate: {
                type: Number,
                min: 0,
                default: 1
            },

            allocation_history: [{
                source_amount: {
                    type: Number,
                    min: 0.01,
                    required: true
                },
                source_currency: {
                    type: String,
                    uppercase: true,
                    match: /^[A-Z]{3}$/,
                    required: true
                },
                target_amount: {
                    type: Number,
                    min: 0.01,
                    required: true
                },
                target_currency: {
                    type: String,
                    uppercase: true,
                    match: /^[A-Z]{3}$/,
                    required: true
                },
                exchange_rate: {
                    type: Number,
                    min: 0.0000001,
                    required: true
                },
                allocated_at: {
                    type: Date,
                    default: Date.now
                }
            }]
        },

        {
            timestamps: true
        }
    );


// =====================================================
// Indexes
// =====================================================

PaymentAllocationSchema.index({
    payment: 1
});

PaymentAllocationSchema.index({
    invoice: 1
});

PaymentAllocationSchema.index(
    {
        payment: 1,
        invoice: 1
    },
    {
        unique: true
    }
);


module.exports =
    mongoose.model(
        'PaymentAllocation',
        PaymentAllocationSchema
    );