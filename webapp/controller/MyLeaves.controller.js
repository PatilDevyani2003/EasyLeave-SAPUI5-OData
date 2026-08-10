sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/FilterType",
  ],
  (
    Controller,
    Fragment,
    MessageToast,
    MessageBox,
    Filter,
    FilterOperator,
    FilterType,
  ) => {
    "use strict";

    return Controller.extend("com.devyani.easyleave.controller.MyLeaves", {
      onInit() {


      },
      // Apply initial filters after rendering ********
      onAfterRendering() {

        if (!this._bInitialFilterApplied) {

          this._bInitialFilterApplied = true;

          this._applyLeaveFilters();
        }
      },
      // Open Edit Leave dialog **********
      onEditLeave(oEvent) {
        var oContext = oEvent.getSource().getBindingContext();
        var oLeave = oContext.getObject();

        console.log("Selected Leave:", oLeave);
        if (!this._pEditLeaveDialog) {
          this._pEditLeaveDialog = Fragment.load({
            id: this.getView().getId(),
            name: "com.devyani.easyleave.view.fragments.EditLeave",
            controller: this,
          }).then(
            function (oDialog) {
              this.getView().addDependent(oDialog);
              return oDialog;
            }.bind(this),
          );
        }

        this._pEditLeaveDialog.then(
          function (oDialog) {
            this.byId("idEditLeaveIdInput").setValue(oLeave.LeaveId);
            this.byId("idEditLeaveTypeSelect").setSelectedKey(oLeave.LeaveType);
            this.byId("idEditFromDatePicker").setDateValue(oLeave.FromDate);
            this.byId("idEditToDatePicker").setDateValue(oLeave.ToDate);
            this.byId("idEditReasonInput").setValue(oLeave.Reason);

            oDialog.open();
          }.bind(this),
        );
      },

      // Update leave details in OData model ********
      onUpdateLeave() {
        var oModel = this.getOwnerComponent().getModel();

        var sLeaveId = this.byId("idEditLeaveIdInput").getValue();

        var oUpdatedData = {
          LeaveType: this.byId("idEditLeaveTypeSelect").getSelectedKey(),
          FromDate: this.byId("idEditFromDatePicker").getDateValue(),
          ToDate: this.byId("idEditToDatePicker").getDateValue(),
          Reason: this.byId("idEditReasonInput").getValue().trim(),
        };

        oModel.update("/LeaveSet(" + sLeaveId + ")", oUpdatedData, {
          success: function () {
            MessageToast.show("Leave updated successfully");

            this._pEditLeaveDialog.then(
              function (oDialog) {
                oDialog.close();
              }.bind(this),
            );

            oModel.refresh(true);
          }.bind(this),

          error: function (oError) {
            console.error("Leave update failed", oError);
          },
        });
      },
      // Close Edit Leave dialog ********
      onCloseEditLeave() {
        this._pEditLeaveDialog.then(
          function (oDialog) {
            oDialog.close();
          }.bind(this),
        );
      },

      // Cancel leave ********
      onCancelLeave(oEvent) {
        var oContext = oEvent.getSource().getBindingContext();
        var oLeave = oContext.getObject();

        MessageBox.confirm(
          "Are you sure you want to cancel Leave " + oLeave.LeaveId + "?",
          {
            title: "Cancel Leave",

            onClose: (sAction) => {
              if (sAction === MessageBox.Action.OK) {
                var oModel = this.getOwnerComponent().getModel();

                oModel.update(
                  "/LeaveSet(" + oLeave.LeaveId + ")",
                  {
                    Status: "Cancelled",
                  },
                  {
                    success: () => {
                      MessageToast.show("Leave cancelled successfully");

                      oModel.refresh(true);
                    },

                    error: (oError) => {
                      console.error("Leave cancellation failed", oError);
                    },
                  },
                );
              }
            },
          },
        );
      },
      // Search by Leave Type
      onSearchLeave() {

        var oTable = this.byId("idMyLeavesTable");
        var oBinding = oTable.getBinding("items");

        if (!oBinding) {
          return;
        }

        this._applyLeaveFilters();
      },


      // Filter by Status
      onStatusFilterChange() {

        var oTable = this.byId("idMyLeavesTable");
        var oBinding = oTable.getBinding("items");

        if (!oBinding) {
          return;
        }

        this._applyLeaveFilters();
      },


      // Search by Leave Type
      onSearchLeave() {

        var oTable = this.byId("idMyLeavesTable");
        var oBinding = oTable.getBinding("items");

        if (!oBinding) {
          return;
        }

        var sSearch = this.byId("idLeaveSearch")
          .getValue()
          .trim();

        var aFilters = [
          new Filter(
            "EmployeeId",
            FilterOperator.EQ,
            "EMP1001"
          ),
          new Filter(
            "Status",
            FilterOperator.NE,
            "Cancelled"
          )
        ];

        if (sSearch) {
          aFilters.push(
            new Filter(
              "LeaveType",
              FilterOperator.Contains,
              sSearch
            )
          );
        }

        oBinding.filter(aFilters);
      },


      // Filter Table 1 by Status
      onStatusFilterChange() {

        var oTable = this.byId("idMyLeavesTable");
        var oBinding = oTable.getBinding("items");

        if (!oBinding) {
          return;
        }

        var sStatus = this.byId("idStatusFilter")
          .getSelectedKey();

        var aFilters = [
          new Filter(
            "EmployeeId",
            FilterOperator.EQ,
            "EMP1001"
          )
        ];

        // If a specific status is selected
        if (sStatus) {

          aFilters.push(
            new Filter(
              "Status",
              FilterOperator.EQ,
              sStatus
            )
          );

        } else {

          // All Status → don't show Cancelled
          aFilters.push(
            new Filter(
              "Status",
              FilterOperator.NE,
              "Cancelled"
            )
          );
        }

        oBinding.filter(aFilters);
      },
    });
  },
);
