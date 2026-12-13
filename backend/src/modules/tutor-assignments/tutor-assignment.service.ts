import { tutorAssignment } from "./tutor-assignment.model.js";
import { User } from "../auth/user.model.js";
import { Role } from "../rbac/role.model.js";
import { RoleUser } from "../rbac/role-user.model.js";
import { Op } from "sequelize";

export class tutorAssignmentService {

  static async findAll() {
    return tutorAssignment.findAll({
      order: [["id", "ASC"]],
    });
  }

  static async findById(id: number) {
    return tutorAssignment.findByPk(id);
  }

  static async create(data: {
    tutorId: number;
    programId: number;
    academicYearId: number;
    assignedAt?: Date;
  }) {
    return tutorAssignment.create(data);
  }

  static async update(
    tutorAssignment: tutorAssignment,
    data: {
      tutorId?: number;
      programId?: number;
      academicYearId?: number;
      assignedAt?: Date;
    }
  ) {
    return tutorAssignment.update(data);
  }

  static async delete(tutorAssignment: tutorAssignment) {
    await tutorAssignment.destroy();
  }

  // Retrieve active users with the Tutor role.
  static async findTutors() {
    const role = await Role.findOne({
      where: { name: "Tutor" },
    });

    if (!role) {
      return [];
    }

    const assignments = await RoleUser.findAll({
      attributes: ["userId"],
      where: { roleId: role.id },
    });

    const tutorIds = assignments.map(
      (assignment) => assignment.userId
    );

    return User.findAll({
      attributes: ["id", "firstName", "lastName"],
      where: {
        id: { [Op.in]: tutorIds },
        isActive: true,
      },
      order: [
        ["lastName", "ASC"],
        ["firstName", "ASC"],
      ],
    });
  }
}