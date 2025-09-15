const Company = require('../models/Company');
const Earning = require('../models/earning');
const Sell = require('../models/sell');
const User = require('../models/User')
const Buy = require('../models/buy');
const Ledger = require('../models/ledger')
const utils = require('../utils');
const mongoose = require("mongoose")
const noOfRecord = 10;
exports.createCompany = async function (req, res) {
    try {
        let query 
        query = {userId: req.userId,isDelete: false,name:req.body.name}
      
        let company
        company = await Company.findOne(query);
        if (company) {
            return res.json({
                success: false,
                data:{
                  company  
                },
                error_code: process.env.ERROR_STRING_COMPANY_NAME_ALREADY_EXIST,
                error_message: process.env["ERROR_CODE_" + process.env.ERROR_STRING_COMPANY_NAME_ALREADY_EXIST]
            });
        }
        query = { userId: req.userId,isDelete: false, mobileNumber:req.body.mobileNumber}
        company = await Company.findOne(query);
        if (company) {
            return res.json({
                success: false,
                data:{
                    company  
                },
                error_code: process.env.ERROR_STRING_COMPANY_PHONE_ALREADY_EXIST,
                error_message: process.env["ERROR_CODE_" + process.env.ERROR_STRING_COMPANY_PHONE_ALREADY_EXIST]
            });
        }
        if (req.body.gstin) {
            query = { userId: req.userId,isDelete: false, gstin:req.body.gstin}
            company = await Company.findOne(query);
            if (company) {
                return res.json({
                    success: false,
                    data:{
                      company  
                    },
                    error_code: process.env.ERROR_STRING_COMPANY_GST_ALREADY_EXIST,
                    error_message: process.env["ERROR_CODE_" + process.env.ERROR_STRING_COMPANY_GST_ALREADY_EXIST]
                });
            }
            let user = await User.findOne({_id: new mongoose.Types.ObjectId(req.userId)})
            console.log("user",user)
            if (user && String(user.gst) == String(req.body.gstin)) {
                return res.json({
                    success: false,
                    data:null,
                    error_code: process.env.ERROR_STRING_USER_GST_ALREADY_EXIST,
                    error_message: process.env["ERROR_CODE_" + process.env.ERROR_STRING_USER_GST_ALREADY_EXIST]
                });
            }
        }
        req.body.userId = req.userId;
        req.body.user = req.user
        const newCompany = await Company.create(req.body);
        return res.json({
            success: true,
            data: {
                newCompany
            },
            success_code: process.env.SUCCESS_STRING_COMPANY_ADDED_SUCCESSFULLY,
            success_message: process.env["SUCCESS_CODE_" + process.env.SUCCESS_STRING_COMPANY_ADDED_SUCCESSFULLY]
        });
    } catch (error) {
        utils.catchErrorLog(error, req, res);
    }
}
exports.deleteCompany = async function (req, res) {
    try {
        if(req.body.companyId){
            let company = await Company.findOneAndUpdate({ _id: req.body.companyId, isDelete: false }, { isDelete: true });
            if(company){
                await Sell.updateMany({companyId:req.body.companyId},{isActive:false});
                await Buy.updateMany({companyId:req.body.companyId},{isActive:false});
                await Earning.updateMany({companyId:req.body.companyId},{isActive:false});
                await Ledger.updateMany({companyId:req.body.companyId},{isActive:false});
                return res.json({
                    success: true,
                    success_code: process.env.SUCCESS_STRING_COMPANY_DELETE_SUCCESSFULLY,
                    success_message: process.env["SUCCESS_CODE_" + process.env.SUCCESS_STRING_COMPANY_DELETE_SUCCESSFULLY]
                });
            }else{

                return res.json({
                    success: true,
                    success_code: process.env.ERROR_CODE_123,
                    success_message: process.env["SUCCESS_CODE_" + process.env.ERROR_STRING_DOCUMENT_NOT_FOUND]
                });
            }
            
        }else{

            return res.json({
                success: true,
                success_code: process.env.ERROR_CODE_124,
                success_message: process.env["SUCCESS_CODE_" + process.env.ERROR_STRING_GENERATED_DOCUMENT_VARIABLE_MISSING]
            });
        }
    } catch (error) {
        utils.catchErrorLog(error, req, res);
    }
}
exports.updateCompany = async function (req, res) {
    try {
        let query 
        query = { _id: {$ne:new mongoose.Types.ObjectId(req.body.companyId)},userId: req.userId,isDelete: false,name:req.body.name}
      
        let company
        company = await Company.findOne(query);
        if (company) {
            return res.json({
                success: false,
                data:{
                  company  
                },
                error_code: process.env.ERROR_STRING_COMPANY_NAME_ALREADY_EXIST,
                error_message: process.env["ERROR_CODE_" + process.env.ERROR_STRING_COMPANY_NAME_ALREADY_EXIST]
            });
        }
        query = { _id: {$ne:new mongoose.Types.ObjectId(req.body.companyId)},userId: req.userId,isDelete: false,mobileNumber:req.body.mobileNumber}
        company = await Company.findOne(query);
        if (company) {
            return res.json({
                success: false,
                data:{
                  company  
                },
                error_code: process.env.ERROR_STRING_COMPANY_PHONE_ALREADY_EXIST,
                error_message: process.env["ERROR_CODE_" + process.env.ERROR_STRING_COMPANY_PHONE_ALREADY_EXIST]
            });
        }
        if (req.body.gstin) {
            query = { _id: {$ne:new mongoose.Types.ObjectId(req.body.companyId)},userId: req.userId,isDelete: false,gstin:req.body.gstin}
            company = await Company.findOne(query);
            if (company) {
                return res.json({
                    success: false,
                    data:{
                      company  
                    },
                    error_code: process.env.ERROR_STRING_COMPANY_GST_ALREADY_EXIST,
                    error_message: process.env["ERROR_CODE_" + process.env.ERROR_STRING_COMPANY_GST_ALREADY_EXIST]
                });
            }
            let user = await User.findOne({_id: new mongoose.Types.ObjectId(req.userId)})
            console.log("user",user)
            if (user && String(user.gst) == String(req.body.gstin)) {
                return res.json({
                    success: false,
                    data:null,
                    error_code: process.env.ERROR_STRING_USER_GST_ALREADY_EXIST,
                    error_message: process.env["ERROR_CODE_" + process.env.ERROR_STRING_USER_GST_ALREADY_EXIST]
                });
            }
        }
        company = await Company.findOneAndUpdate({ _id: new mongoose.Types.ObjectId(req.body.companyId),isDelete: false},req.body,{new:true});
        return res.json({
            success: true,
            data: {
                company
            },
            success_code: process.env.SUCCESS_STRING_COMPANY_UPDATE_SUCCESSFULLY,
            success_message: process.env["SUCCESS_CODE_" + process.env.SUCCESS_STRING_COMPANY_UPDATE_SUCCESSFULLY]
        });
    } catch (error) {
        utils.catchErrorLog(error, req, res);
    }
}
exports.getCompanies = async function (req, res) {
    try {
        let companies = []
        let query = {userId:req.userId, isDelete: { $ne: true } };
        let sortObj = {};
        if (req.query.sortColumn && req.query.sortDirection) {
            sortObj[req.query.sortColumn] = parseInt(req.query.sortDirection)
        } else {
            sortObj = { createdAt: -1 };
        }
        if (req.query.searchString) {
            const searchValue = req.query.searchString.trim();
            if (searchValue) {
                query.$or = [
                    { name: { $regex: new RegExp(searchValue, 'i') } },
                    { gstin: { $regex: new RegExp(searchValue, 'i') } },
                    { address: { $regex: new RegExp(searchValue, 'i') } }
                ];
            }
        }
        if (req.query.companyId) {
            query._id = req.query.companyId;
        }
        if (req.query.limit) {
            limit = Number(req.query.limit);
        }
        if (req.query.export) {
            companies = await Company.find(query);
            utils.generateExcel({ name: "string", address: "string", districtId_name: "string" }, registrarboys, "registrarboys.xlsx", req, res)
            return;
        } else if (req.query.pdf) {
            companies = await Company.find(query);
            utils.generatePDF({ name: "string", address: "string", districtId_name: "string" }, registrarboys, "registrarboys.xlsx", req, res)
            return;
        } else if (req.query.page == undefined) {
            companies = await Company.find(query).sort(sortObj);
            return res.json({
                success: true,
                data: {
                    companies,
                }
            });
        } else {
            let page = parseInt(req.query.page);
            let limit = parseInt(req.query.limit);
            let skipIndex = (page - 1) * limit;            
            let totalRecord = await Company.countDocuments(query);
            let pageNumber = Math.ceil(totalRecord / limit);
            companies = await Company.find(query).sort(sortObj).skip(skipIndex).limit(limit);
            return res.json({
                success: true,
                data: {
                    companies,
                    total: totalRecord,
                    page: pageNumber,
                }
            });
        }
    } catch (error) {
        utils.catchErrorLog(error, req, res);
    }
}
