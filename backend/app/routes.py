from flask import Blueprint, jsonify, request
from .models import Project, Chapter, db

bp = Blueprint('api', __name__, url_prefix='/api')


# --- 项目操作 ---
@bp.route('/projects', methods=['GET'])
def get_projects():
    projects = Project.query.all()
    return jsonify([project.to_dict() for project in projects])

@bp.route('/projects', methods=['POST'])
def create_project():
    data = request.get_json()

    if not data or not data.get('title'):
        return jsonify({'error': 'Title is required'}), 400

    project = Project(title=data['title'], content=data.get('content', ''))
    db.session.add(project)
    db.session.commit()

    return jsonify(project.to_dict()), 201

@bp.route('/projects/<int:project_id>', methods=['GET'])
def get_project(project_id: int):
    """根据ID获取单个项目"""
    project = Project.query.get_or_404(project_id) # 如果找不到，返回404错误
    return jsonify(project.to_dict())

@bp.route('/projects/<int:project_id>', methods=['PUT'])
def update_project(project_id: int):
    """更新一个已存在的项目"""
    project = Project.query.get_or_404(project_id)
    data = request.get_json()

    if 'title' in data:
        project.title = data['title']
    if 'content' in data:
        project.content = data['content']

    db.session.commit() # 提交更改到数据库

    return jsonify(project.to_dict())

@bp.route('/projects/<int:project_id>', methods=['DELETE'])
def delete_project(project_id: int):
    """删除一个项目"""
    project = Project.query.get_or_404(project_id)
    db.session.delete(project)
    db.session.commit()
    return jsonify({'message': 'Project deleted'}), 200

# --- 章节操作 ---
@bp.route('/projects/<int:project_id>/chapters', methods=['GET'])
def get_project_chapters(project_id):
    """获取一个项目下的所有根章节（没有父章节的章节）"""
    chapters = Chapter.query.filter_by(project_id=project_id, parent_id=None).order_by(Chapter.order_index).all()
    return jsonify([c.to_dict() for c in chapters])

@bp.route('/chapters/<int:chapter_id>/children', methods=['GET'])
def get_chapter_children(chapter_id):
    """获取某个章节的所有子章节"""
    chapters = Chapter.query.filter_by(parent_id=chapter_id).order_by(Chapter.order_index).all()
    return jsonify([c.to_dict() for c in chapters])

@bp.route('/chapters', methods=['POST'])
def create_chapter():
    """创建一个新章节"""
    data = request.get_json()
    if not data or not data.get('title') or data.get('project_id') is None:
        return jsonify({'error': 'Title and project_id are required.'}), 400

    new_chapter = Chapter(
        title=data['title'],
        project_id=data['project_id'],
        parent_id=data.get('parent_id', None), # 如果不传parent_id，默认为None（根章节）
        order_index=data.get('order_index', 0),
        content=data.get('content', '')
    )

    db.session.add(new_chapter)
    db.session.commit()

    return jsonify(new_chapter.to_dict()), 201

@bp.route('/chapters/<int:chapter_id>', methods=['PUT'])
def update_chapter(chapter_id):
    """更新一个章节"""
    chapter = Chapter.query.get_or_404(chapter_id)
    data = request.get_json()

    if 'title' in data:
        chapter.title = data['title']
    if 'content' in data:
        chapter.content = data['content']
    if 'order_index' in data:
        chapter.order_index = data['order_index']

    db.session.commit()
    return jsonify(chapter.to_dict())

@bp.route('/chapters/<int:chapter_id>', methods=['DELETE'])
def delete_chapter(chapter_id):
    """删除一个章节（以及它的所有子章节？这是一个重要的设计决策！）"""
    chapter = Chapter.query.get_or_404(chapter_id)

    if chapter.children.count() > 0:
        return jsonify({'error': 'Cannot delete a chapter that has children.'}), 400

    db.session.delete(chapter)
    db.session.commit()
    return jsonify({'message': 'Chapter deleted successfully.'})
