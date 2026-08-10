sap.ui.define(
    [
        "sap/ui/core/mvc/Controller",
        "sap/m/MessageToast"
    ],
    (Controller, MessageToast) => {
        "use strict";

        return Controller.extend(
            "com.devyani.easyleave.controller.ApplyLeave",
            {

                onInit() {
                    // OData model comes from manifest.json
                },

                // Submit new leave request
                onSubmitLeave() {

                    var oEmployeeName = this.byId("idEmployeeNameInput");
                    var oFromDate = this.byId("idFromDatePicker");
                    var oToDate = this.byId("idToDatePicker");
                    var oReason = this.byId("idReasonInput");

                    // Employee Name validation
                    var sEmployeeName = oEmployeeName.getValue().trim();

                    if (!sEmployeeName) {

                        oEmployeeName.setValueState("Error");
                        oEmployeeName.setValueStateText(
                            "Employee Name is required"
                        );

                        return;
                    }

                    if (!/^[A-Za-z ]+$/.test(sEmployeeName)) {

                        oEmployeeName.setValueState("Error");
                        oEmployeeName.setValueStateText(
                            "Name must contain letters only"
                        );

                        return;
                    }

                    oEmployeeName.setValueState("None");

                    // Date validation
                    var dFromDate = oFromDate.getDateValue();
                    var dToDate = oToDate.getDateValue();

                    if (!dFromDate) {

                        oFromDate.setValueState("Error");
                        oFromDate.setValueStateText(
                            "From Date is required"
                        );

                        return;
                    }

                    if (!dToDate) {

                        oToDate.setValueState("Error");
                        oToDate.setValueStateText(
                            "To Date is required"
                        );

                        return;
                    }

                    if (dFromDate > dToDate) {

                        oToDate.setValueState("Error");
                        oToDate.setValueStateText(
                            "To Date cannot be before From Date"
                        );

                        return;
                    }

                    oFromDate.setValueState("None");
                    oToDate.setValueState("None");

                    // Reason validation
                    var sReason = oReason.getValue().trim();

                    if (!sReason) {

                        oReason.setValueState("Error");
                        oReason.setValueStateText(
                            "Reason is required"
                        );

                        return;
                    }

                    oReason.setValueState("None");

                    var oModel = this.getOwnerComponent().getModel();

                    // Read existing records to generate next Leave ID
                    oModel.read("/LeaveSet", {

                        success: function (oData) {

                            var iNextLeaveId = 1001;

                            oData.results.forEach(function (oLeave) {

                                var iLeaveId = parseInt(
                                    oLeave.LeaveId,
                                    10
                                );

                                if (!isNaN(iLeaveId)) {

                                    iNextLeaveId = Math.max(
                                        iNextLeaveId,
                                        iLeaveId + 1
                                    );
                                }
                            });

                            // Prepare new leave data
                            var oLeaveData = {

                                LeaveId: iNextLeaveId,
                                EmployeeId: "EMP1001",
                                EmployeeName: "Devyani",
                                LeaveType: this.byId("idLeaveTypeSelect").getSelectedKey(),
                                FromDate: dFromDate,
                                ToDate: dToDate,
                                Reason: sReason,
                                Status: "Pending"
                            };

                            // Create new leave request
                            oModel.create(
                                "/LeaveSet",
                                oLeaveData,
                                {

                                    success: function () {

                                        MessageToast.show(
                                            "Leave applied successfully"
                                        );

                                        this._resetApplyLeaveForm();

                                        oModel.refresh(true);

                                    }.bind(this),

                                    error: function (oError) {

                                        console.error(
                                            "Leave creation failed",
                                            oError
                                        );

                                    }
                                }
                            );

                        }.bind(this),

                        error: function (oError) {

                            console.error(
                                "Failed to read LeaveSet",
                                oError
                            );

                        }
                    });
                },

                // Clear form
                onClearLeave() {

                    this._resetApplyLeaveForm();

                },

                // Reset form fields
                _resetApplyLeaveForm() {

                    this.byId(
                        "idEmployeeNameInput"
                    ).setValue("Devyani");

                    this.byId(
                        "idLeaveTypeSelect"
                    ).setSelectedKey("Casual");

                    this.byId(
                        "idFromDatePicker"
                    ).setValue("");

                    this.byId(
                        "idToDatePicker"
                    ).setValue("");

                    this.byId(
                        "idReasonInput"
                    ).setValue("");

                    this.byId(
                        "idEmployeeNameInput"
                    ).setValueState("None");

                    this.byId(
                        "idFromDatePicker"
                    ).setValueState("None");

                    this.byId(
                        "idToDatePicker"
                    ).setValueState("None");

                    this.byId(
                        "idReasonInput"
                    ).setValueState("None");
                }

            }
        );
    }
);