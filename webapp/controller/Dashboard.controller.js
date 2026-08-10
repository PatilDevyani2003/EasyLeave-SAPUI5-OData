sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/core/Fragment", "sap/m/MessageToast"],
  (Controller, Fragment, MessageToast) => {
    "use strict";

    return Controller.extend("com.devyani.easyleave.controller.Dashboard", {
      onInit() {
        this.loadDashboardKPIs();
      },

      // Load KPI values from OData
      loadDashboardKPIs() {
        var oModel = this.getOwnerComponent().getModel();

        oModel.read("/LeaveSet", {
          success: function (oData) {
            var iTotal = oData.results.length;
            var iPending = 0;
            var iApproved = 0;
            var iRejected = 0;

            oData.results.forEach(function (oLeave) {
              switch (oLeave.Status) {
                case "Pending":
                  iPending++;
                  break;

                case "Approved":
                  iApproved++;
                  break;

                case "Rejected":
                  iRejected++;
                  break;
              }
            });

            this.byId("idTotalLeavesTile").setSubheader(iTotal.toString());

            this.byId("idPendingLeavesTile").setSubheader(iPending.toString());

            this.byId("idApprovedLeavesTile").setSubheader(
              iApproved.toString(),
            );

            this.byId("idRejectedLeavesTile").setSubheader(
              iRejected.toString(),
            );
          }.bind(this),

          error: function (oError) {
            console.log(oError);
          },
        });
      },

      // Open Apply Leave dialog
      onApplyLeave() {
        if (!this._pApplyLeaveDialog) {
          this._pApplyLeaveDialog = Fragment.load({
            id: this.getView().getId(),
            name: "com.devyani.easyleave.view.fragments.ApplyLeave",
            controller: this,
          }).then(
            function (oDialog) {
              this.getView().addDependent(oDialog);

              return oDialog;
            }.bind(this),
          );
        }

        this._pApplyLeaveDialog.then(function (oDialog) {
          oDialog.open();
        });
      },

      // We'll implement OData create() next
      onSubmitLeave() {
        var oEmployeeName = this.byId("idEmployeeNameInput");
        var oFromDate = this.byId("idFromDatePicker");
        var oToDate = this.byId("idToDatePicker");
        var oReason = this.byId("idReasonInput");

        // Employee Name validation
        var sEmployeeName = oEmployeeName.getValue().trim();

        if (!sEmployeeName) {
          oEmployeeName.setValueState("Error");
          oEmployeeName.setValueStateText("Employee Name is required");
          return;
        }

        if (!/^[A-Za-z ]+$/.test(sEmployeeName)) {
          oEmployeeName.setValueState("Error");
          oEmployeeName.setValueStateText("Name must contain letters only");
          return;
        }

        oEmployeeName.setValueState("None");

        // Date validation
        var dFromDate = oFromDate.getDateValue();
        var dToDate = oToDate.getDateValue();

        if (!dFromDate) {
          oFromDate.setValueState("Error");
          oFromDate.setValueStateText("From Date is required");
          return;
        }

        if (!dToDate) {
          oToDate.setValueState("Error");
          oToDate.setValueStateText("To Date is required");
          return;
        }

        if (dFromDate > dToDate) {
          oToDate.setValueState("Error");
          oToDate.setValueStateText("To Date cannot be before From Date");
          return;
        }

        oFromDate.setValueState("None");
        oToDate.setValueState("None");

        // Reason validation
        var sReason = oReason.getValue().trim();

        if (!sReason) {
          oReason.setValueState("Error");
          oReason.setValueStateText("Reason is required");
          return;
        }

        oReason.setValueState("None");

        var oModel = this.getOwnerComponent().getModel();

        // First READ existing records
        oModel.read("/LeaveSet", {
          success: function (oData) {
            var iNextLeaveId = 1001;

            oData.results.forEach(function (oLeave) {
              var iLeaveId = parseInt(oLeave.LeaveId, 10);

              if (!isNaN(iLeaveId)) {
                iNextLeaveId = Math.max(iNextLeaveId, iLeaveId + 1);
              }
            });

            console.log("New Leave ID:", iNextLeaveId);

            // Create only AFTER READ is completed
            var oLeaveData = {
              LeaveId: iNextLeaveId,
              EmployeeId: "EMP1001",
              EmployeeName: sEmployeeName,
              LeaveType: this.byId("idLeaveTypeSelect").getSelectedKey(),
              FromDate: dFromDate,
              ToDate: dToDate,
              Reason: sReason,
              Status: "Pending",
            };

            oModel.create("/LeaveSet", oLeaveData, {
              success: function () {
                MessageToast.show("Leave applied successfully");

                this._resetApplyLeaveForm();

                this._pApplyLeaveDialog.then(function (oDialog) {
                  oDialog.close();
                });

                oModel.refresh(true);
              }.bind(this),

              error: function (oError) {
                console.error("Leave creation failed", oError);
              },
            });
          }.bind(this),

          error: function (oError) {
            console.error("Failed to read LeaveSet", oError);
          },
        });
      },
      _resetApplyLeaveForm() {
        this.byId("idEmployeeNameInput").setValue("");
        this.byId("idLeaveTypeSelect").setSelectedKey("Casual");
        this.byId("idFromDatePicker").setValue("");
        this.byId("idToDatePicker").setValue("");
        this.byId("idReasonInput").setValue("");

        this.byId("idEmployeeNameInput").setValueState("None");
        this.byId("idFromDatePicker").setValueState("None");
        this.byId("idToDatePicker").setValueState("None");
        this.byId("idReasonInput").setValueState("None");
      },
      // Close dialog
      onCloseApplyLeave() {
        this._resetApplyLeaveForm();

        this._pApplyLeaveDialog.then(function (oDialog) {
          oDialog.close();
        });
      },

      onTotalLeavesPress() {},

      onPendingLeavesPress() {},

      onApprovedLeavesPress() {},

      onRejectedLeavesPress() {},

      onLeavePress() {},
    });
  },
);
